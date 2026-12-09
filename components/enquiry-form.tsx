'use client'

import { useState } from 'react'
import { gym, plans, whatsappUrl } from '@/lib/gym'
import { enquirySchema, type Enquiry } from '@/lib/enquiry'

type Fields = Partial<Record<keyof Enquiry, string[]>>

export function EnquiryForm({ intent, selectedPlan, program, coach, configured }: { intent: Enquiry['intent']; selectedPlan: string; program: string; coach: string; configured: boolean }) {
  const [plan, setPlan] = useState(selectedPlan)
  const [goal, setGoal] = useState(program)
  const [fields, setFields] = useState<Fields>({})
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; text: string }>({ type: 'idle', text: '' })
  const [contact, setContact] = useState({ name: '', mobile: '', date: '' })
  const selected = plans.find(item => item.id === plan)
  const label = intent === 'join' ? 'Preferred joining date' : 'Preferred visit date'
  const whatsApp = whatsappUrl(['Hi! I’d like to enquire at ' + gym.name + '.', selected && 'Membership: ' + selected.name, coach && 'Trainer: ' + coach, contact.name && 'Name: ' + contact.name, contact.mobile && 'Mobile: ' + contact.mobile, goal && 'Fitness goal: ' + goal, contact.date && label + ': ' + contact.date].filter(Boolean).join('\n'))

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status.type === 'loading' || status.type === 'success') return
    const form = event.currentTarget
    const data = enquirySchema.safeParse({ ...Object.fromEntries(new FormData(form)), intent })
    if (!data.success) {
      const errors = data.error.flatten().fieldErrors
      setFields(errors)
      setStatus({ type: 'error', text: 'Please check the highlighted fields.' })
      const firstField = Object.keys(errors).find(key => key !== 'website')
      if (firstField) (form.elements.namedItem(firstField) as HTMLElement | null)?.focus()
      return
    }
    setFields({})
    setStatus({ type: 'loading', text: 'Sending your enquiry…' })
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data.data) })
      const result = await response.json()
      setFields(result.fields ?? {})
      setStatus({ type: response.ok ? 'success' : 'error', text: result.message })
    } catch {
      setStatus({ type: 'error', text: 'We could not confirm receipt. Check your connection and try again.' })
    }
  }

  function error(name: keyof Enquiry) {
    return fields[name]?.[0] && <small id={name + '-error'} className="field-error">{fields[name][0]}</small>
  }
  function aria(name: keyof Enquiry) {
    return { 'aria-invalid': Boolean(fields[name]?.length), 'aria-describedby': fields[name]?.length ? name + '-error' : undefined }
  }

  return <form className="enquiry" onSubmit={submit}>
    {coach && <p>Consultation with {coach}</p>}
    <div className="form-grid">
      <label>Full name <input required name="name" autoComplete="name" maxLength={100} onChange={event => setContact({ ...contact, name: event.target.value })} {...aria('name')} />{error('name')}</label>
      <label>Mobile number <input required name="mobile" type="tel" autoComplete="tel" maxLength={22} onChange={event => setContact({ ...contact, mobile: event.target.value })} {...aria('mobile')} />{error('mobile')}</label>
      <label>Email address <span>(optional)</span><input name="email" type="email" autoComplete="email" maxLength={200} {...aria('email')} />{error('email')}</label>
      <label>Fitness goal <input required name="goal" maxLength={180} value={goal} onChange={event => setGoal(event.target.value)} {...aria('goal')} />{error('goal')}</label>
      <label>Interested membership {intent !== 'join' && <span>(optional)</span>}<select name="plan" required={intent === 'join'} value={plan} onChange={event => setPlan(event.target.value)} {...aria('plan')}><option value="">Select a membership</option>{plans.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</select>{error('plan')}</label>
      <label>{label} <span>(optional)</span><input name="date" type="date" onChange={event => setContact({ ...contact, date: event.target.value })} {...aria('date')} />{error('date')}</label>
    </div>
    <label>Message <span>(optional)</span><textarea name="message" defaultValue={coach ? "I’d like to book a consultation with " + coach + "." : ""} rows={5} maxLength={1500} {...aria('message')} />{error('message')}</label>
    <div hidden><label>Leave this field empty<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
    {!configured && <p className="form-status">Online enquiry submission is awaiting setup.</p>}
    <div className="buttons">
      <button className="button" type="submit" disabled={!configured || status.type === 'loading' || status.type === 'success'}>{status.type === 'loading' ? 'Sending…' : 'Send Enquiry'}</button>
      {whatsApp && <a className="button outline" href={whatsApp}>Continue on WhatsApp</a>}
    </div>
    <p className={'form-status ' + status.type} role="status">{status.text}</p>
  </form>
}
