import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/shared'
import { PriceTable, SampleNotice } from '@/components/membership'
import { PrintButton } from '@/components/print'
import { gym, benefitNames, plans, rupees, services } from '@/lib/gym'

const title = 'Membership & Fees'
const description = 'Compare gym memberships and print the ' + gym.name + ' rate sheet.'
export const metadata: Metadata = { title, description, openGraph: { title: title + ' | ' + gym.name, description } }

export default function Membership() {
  const policies = [
    ['Taxes and registration', gym.taxes], ['Membership validity', gym.validity],
    ['Cancellation and refunds', gym.cancellations], ['Membership freezing', gym.freezing],
    ['Payment methods', gym.paymentMethods], ['Student and corporate discounts', gym.discounts],
  ]
  return <div className="membership-page">
    <PageHead label="Membership & fees" title="Invest in yourself."><p>Straightforward memberships. No unnecessary complications.</p></PageHead>
    <div className="container section rates">
      <p className="print-only">{gym.name} | Membership & Fees</p>
      <div className="section-line"><h2>Membership rates</h2><PrintButton /></div>
      <SampleNotice />
      {gym.promotion && <p>{gym.promotion}</p>}
      <PriceTable complete />
      <section className="rate-section"><h2>Membership benefits</h2>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Membership benefits comparison"><table>
          <thead><tr><th scope="col">Benefit</th>{plans.map(plan => <th scope="col" key={plan.id}>{plan.name}</th>)}</tr></thead>
          <tbody>{benefitNames.map((benefit, index) => <tr key={benefit}><th scope="row">{benefit}</th>{plans.map(plan => <td key={plan.id}>{plan.benefits[index] === true ? 'Included' : plan.benefits[index] === false ? 'Not included' : 'To confirm'}</td>)}</tr>)}</tbody>
        </table></div>
      </section>
      <section className="rate-section"><h2>Additional services</h2>
        <table><thead><tr><th scope="col">Service</th><th scope="col">{gym.samplePrices ? 'Sample fee' : 'Fee'}</th></tr></thead><tbody>{services.map(([service, fee]) => <tr key={service}><th scope="row">{service}</th><td>{rupees(fee)}</td></tr>)}</tbody></table>
      </section>
      <section className="rate-section"><h2>Membership terms</h2>
        <dl className="policy-list">{policies.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || 'Awaiting confirmation.'}</dd></div>)}</dl>
      </section>
      <Link className="button no-print" href="/contact?intent=join">Membership Enquiry</Link>
    </div>
  </div>
}
