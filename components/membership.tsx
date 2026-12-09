import Link from 'next/link'
import { gym, plans, rupees, whatsappUrl } from '@/lib/gym'

export function PriceTable({ complete = false }: { complete?: boolean }) {
  return <div className="table-scroll" role="region" aria-label="Membership prices" tabIndex={0}>
    <table>
      <thead><tr><th scope="col">Membership</th><th scope="col">Duration</th><th scope="col">Total fees</th>{complete && <><th scope="col">Effective monthly cost</th><th scope="col" className="no-print">Enquire</th></>}</tr></thead>
      <tbody>{plans.map(plan => {
        const whatsApp = whatsappUrl('Hi! I’d like to enquire about the ' + plan.name + ' membership at ' + gym.name + '.')
        return <tr className={plan.id === 'annual' ? 'featured' : ''} key={plan.id}>
          <th scope="row">{plan.name}</th><td>{plan.months} {plan.months === 1 ? 'month' : 'months'}</td><td>{rupees(plan.fee)}</td>
          {complete && <><td>{rupees(Math.round(plan.fee / plan.months))}</td><td className="plan-actions no-print">
            <Link className="text-link" href={'/contact?intent=join&plan=' + plan.id}>Enquiry Form</Link>
            {whatsApp && <a className="text-link" href={whatsApp}>WhatsApp Enquiry</a>}
          </td></>}
        </tr>
      })}</tbody>
    </table>
  </div>
}

export function SampleNotice() {
  return gym.samplePrices && <p className="sample-note">Sample rates in INR. Final fees are subject to gym confirmation.</p>
}
