import type { Metadata } from 'next'
import { ContactDetails, PageHead } from '@/components/shared'
import { EnquiryForm } from '@/components/enquiry-form'
import { gym, plans, programs, whatsappUrl } from '@/lib/gym'

const description = 'Enquire about training, join ' + gym.name + ' or plan a gym visit.'
export const metadata: Metadata = { title: 'Contact', description, openGraph: { title: 'Contact | ' + gym.name, description } }

export default async function Contact({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const query = await searchParams
  const intent = query.intent === 'join' || query.intent === 'visit' || query.intent === 'consultation' ? query.intent : 'general'
  const selectedPlan = plans.find(plan => plan.id === query.plan)?.id || ''
  const program = programs.find(item => item.name === query.program)?.name || ''
  const coach = gym.trainers.find(trainer => trainer.name === query.coach)?.name || ''
  const whatsApp = whatsappUrl('Hi! I’d like to enquire at ' + gym.name + '.')
  const configured = ['SITE_URL', 'ENQUIRY_WEBHOOK_URL', 'ENQUIRY_WEBHOOK_TOKEN', 'UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN', 'CLIENT_IP_HEADER'].every(key => Boolean(process.env[key]))
  const heading = { general: 'Get in touch.', join: 'Join ' + gym.name + '.', visit: 'Book a gym visit.', consultation: 'Book a consultation.' }[intent]

  return <>
    <PageHead label="Contact" title={heading}><p>Tell us what you’re working toward and how we can help.</p></PageHead>
    <div className="container section contact-grid">
      <aside><h2>Gym information</h2><ContactDetails />
        {whatsApp && <p><a className="text-link" href={whatsApp}>WhatsApp the Gym</a></p>}
        {gym.mapUrl && <p><a className="text-link" href={gym.mapUrl}>Get Directions</a></p>}
        {gym.mapEmbedUrl && <iframe className="map" src={gym.mapEmbedUrl} title={gym.name + ' location'} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
      </aside>
      <EnquiryForm key={String(intent) + selectedPlan + program + coach} intent={intent} selectedPlan={selectedPlan} program={program} coach={coach} configured={configured} />
    </div>
  </>
}
