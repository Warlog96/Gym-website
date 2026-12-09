import Image from 'next/image'
import Link from 'next/link'
import { gym, nav } from '@/lib/gym'
import { Brand } from './navigation'

export function Photo({ src, alt, className, priority = false, sizes = '(max-width: 760px) 100vw, 50vw' }: { src: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  return <div className={'photo ' + (className ?? '')}><Image src={src} alt={alt} fill sizes={sizes} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} /></div>
}

export function PageHead({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) {
  return <div className="page-head"><div className="container">
    <p className="eyebrow"><span />{label}</p>
    <h1>{title}</h1>
    {children && <div className="page-intro">{children}</div>}
  </div></div>
}

export function FinalCTA() {
  return <section className="final-cta"><div className="container final-grid">
    <h2>Your next era<br />starts now.</h2>
    <div className="buttons"><Link className="button black" href="/contact?intent=join">Join Now</Link><Link className="button outline-black" href="/contact?intent=visit">Book a Gym Visit</Link></div>
  </div></section>
}

export function ContactDetails() {
  return <address>
    {gym.address && <p>{gym.address}</p>}
    {gym.phone && <p><a href={'tel:' + gym.phone}>{gym.phone}</a></p>}
    {gym.email && <p><a href={'mailto:' + gym.email}>{gym.email}</a></p>}
    {gym.hours.length > 0 && <p>{gym.hours.join(' · ')}</p>}
    {gym.social.map(item => <p key={item.url}><a href={item.url}>{item.label}</a></p>)}
    {!gym.address && !gym.phone && !gym.email && <p>Address and contact details are awaiting confirmation.</p>}
    {!gym.hours.length && <p>Opening hours are awaiting confirmation.</p>}
  </address>
}

export function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-grid">
      <div><Brand /><p>{gym.tagline}</p></div>
      <div><h2>Explore</h2>{nav.slice(1, 5).map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}</div>
      <div><h2>Plan your visit</h2><Link href="/membership">Membership &amp; Fees</Link><Link href="/gallery">Gallery</Link><Link href="/contact">Contact</Link><Link href="/contact?intent=visit">Book a Gym Visit</Link></div>
      <div><h2>Gym information</h2><ContactDetails /></div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} {gym.name}</p><div><Link href="/privacy">Privacy Policy</Link><Link href="/terms">Terms &amp; Conditions</Link></div></div>
    <div className="watermark" aria-hidden="true">{gym.name}</div>
  </div></footer>
}
