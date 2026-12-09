import { createHmac } from 'node:crypto'
import { enquirySchema } from '@/lib/enquiry'

const MAX_BODY = 12_000

export async function POST(request: Request) {
  const reply = (message: string, status: number, extra?: object) => Response.json({ message, ...extra }, { status })
  const origin = request.headers.get('origin')
  const allowedOrigin = new URL(process.env.SITE_URL || request.url).origin
  if (origin && origin !== allowedOrigin) return reply('This request could not be verified.', 403)
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply('Unsupported request format.', 415)

  const { ENQUIRY_WEBHOOK_URL, ENQUIRY_WEBHOOK_TOKEN, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, SITE_URL, CLIENT_IP_HEADER } = process.env
  if (!ENQUIRY_WEBHOOK_URL || !ENQUIRY_WEBHOOK_TOKEN || !UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN || !SITE_URL || !CLIENT_IP_HEADER) {
    return reply('Online enquiries are currently unavailable. Please try again later.', 503)
  }

  let body: unknown
  try {
    const reader = request.body?.getReader()
    const decoder = new TextDecoder()
    let raw = ''
    let bytes = 0
    if (!reader) return reply('The request is empty.', 400)
    while (true) {
      const { value, done } = await reader.read()
      if (done) break
      bytes += value.byteLength
      if (bytes > MAX_BODY) {
        await reader.cancel()
        return reply('The enquiry is too long.', 413)
      }
      raw += decoder.decode(value, { stream: true })
    }
    body = JSON.parse(raw + decoder.decode())
  } catch {
    return reply('The request could not be read.', 400)
  }

  const parsed = enquirySchema.safeParse(body)
  if (!parsed.success) return reply('Please check the highlighted fields.', 422, { fields: parsed.error.flatten().fieldErrors })

  try {
    const ip = request.headers.get(CLIENT_IP_HEADER)?.split(',')[0]?.trim()
    if (!ip) return reply('This connection could not be verified.', 503)
    const key = 'enquiry:' + createHmac('sha256', ENQUIRY_WEBHOOK_TOKEN).update(ip).digest('hex')
    const limited = await fetch(UPSTASH_REDIS_REST_URL, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + UPSTASH_REDIS_REST_TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify(['EVAL', "local count=redis.call('INCR',KEYS[1]); if count==1 then redis.call('EXPIRE',KEYS[1],600) end; return count", 1, key]),
      signal: AbortSignal.timeout(5000),
    })
    const limit = await limited.json()
    if (!limited.ok || typeof limit.result !== 'number') return reply('Please try again later.', 503)
    if (limit.result > 5) return reply('Too many enquiries. Please wait a few minutes and try again.', 429)

    const { website: _website, ...enquiry } = parsed.data
    const sent = await fetch(ENQUIRY_WEBHOOK_URL, {
      method: 'POST', redirect: 'error',
      headers: { Authorization: 'Bearer ' + ENQUIRY_WEBHOOK_TOKEN, 'Content-Type': 'application/json' },
      body: JSON.stringify(enquiry), signal: AbortSignal.timeout(8000),
    })
    if (!sent.ok) return reply('We could not confirm receipt of your enquiry. Please try again later.', 502)
    return reply('Your enquiry has been received.', 200)
  } catch {
    return reply('We could not confirm receipt of your enquiry. Please try again later.', 502)
  }
}
