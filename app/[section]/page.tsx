import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { FinalCTA, PageHead, Photo } from '@/components/shared'
import { Gallery } from '@/components/gallery'
import { galleryCategories, gym, programs, referenceGallery } from '@/lib/gym'

const sections = {
  about: { label: 'About Us', title: 'A culture of strength.', description: 'The training philosophy and community behind ' + gym.name + '.' },
  facilities: { label: 'Facilities', title: 'The training floor.', description: 'Explore the equipment, training areas and amenities at ' + gym.name + '.' },
  programs: { label: 'Training Programs', title: 'Train with purpose.', description: 'Find a training approach that fits your goals.' },
  trainers: { label: 'Trainers', title: 'Meet the coaches.', description: 'Explore trainer profiles and request a consultation at ' + gym.name + '.' },
  gallery: { label: 'Gallery', title: 'Inside the frame.', description: 'Browse gym photography, training sessions and approved member stories.' },
  privacy: { label: 'Privacy Policy', title: 'Your information.', description: 'How the ' + gym.name + ' website handles enquiry information.' },
  terms: { label: 'Terms & Conditions', title: 'Terms & conditions.', description: 'Information about sample rates, enquiries and gym membership terms.' },
}
type Section = keyof typeof sections
type Props = { params: Promise<{ section: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return Object.keys(sections).map(section => ({ section }))
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params
  const item = sections[section as Section]
  return item ? { title: item.label, description: item.description, openGraph: { title: item.label + ' | ' + gym.name, description: item.description } } : {}
}

function About() {
  return <div className="container section about-content">
    <div className="editorial">
      <div><Photo src={gym.introPhoto.image} alt={gym.introPhoto.alt} className="editorial-photo" />{gym.introPhoto.caption && <p className="caption">{gym.introPhoto.caption}</p>}</div>
      <div><h2>Built by discipline.</h2><p>Start with movements you can perform well. Build on them through regular practice, considered progressions and enough time to recover.</p><h3>Mission &amp; vision</h3><p>Make strength training approachable and give people room to build confidence, whatever their starting point.</p></div>
    </div>
    <div className="index-list">
      <article><h2>Gym history</h2><p>{gym.history || 'The gym’s history is awaiting publication.'}</p></article>
      <article><h2>Founder</h2><p>{gym.founder || 'The founder introduction is awaiting publication.'}</p></article>
      <article><h2>Training together</h2><p>Share equipment, respect the people training around you and make space for beginners to find their footing.</p></article>
      <article><h2>Operating hours</h2><p>{gym.hours.join(' · ') || 'Opening hours are awaiting confirmation.'}</p></article>
    </div>
  </div>
}

function Facilities() {
  return <div className="container section">
    {gym.facilities.length ? <div className="program-directory">{gym.facilities.map((item, index) => <article className="directory-row" key={item.name}><Photo src={item.image} alt={item.alt} /><div><p className="eyebrow">{String(index + 1).padStart(2, '0')}</p><h2>{item.name}</h2><p>{item.description}</p></div></article>)}</div> :
      <div className="editorial"><div><Photo src={gym.introPhoto.image} alt={gym.introPhoto.alt} className="editorial-photo" />{gym.introPhoto.caption && <p className="caption">{gym.introPhoto.caption}</p>}</div><div><h2>Plan a walkthrough.</h2><p>The gym’s equipment, training zones and amenities are awaiting confirmation.</p><Link className="button" href="/contact?intent=visit">Book a Gym Visit</Link></div></div>}
    <aside className="info-block"><h2>Safety &amp; hygiene</h2><p>{gym.safety || 'Ask the gym team about equipment induction, cleaning practices and floor rules before your first session.'}</p></aside>
  </div>
}

function Programs() {
  return <div className="container section program-directory">{programs.map((program, index) => <article className="directory-row" key={program.name}>
    <Photo src={'/photos/' + program.image + '.jpg'} alt="" />
    <div><p className="eyebrow">{String(index + 1).padStart(2, '0')}</p><h2>{program.name}</h2><p>{program.description}</p><Link className="text-link" href={'/contact?program=' + encodeURIComponent(program.name)}>Enquire About {program.name}</Link></div>
  </article>)}</div>
}

function Trainers() {
  return <div className="container section">
    {gym.trainers.length ? <div className="program-directory">{gym.trainers.map(trainer => <article className="directory-row" key={trainer.name}>
      <Photo src={trainer.image} alt={trainer.name} />
      <div><h2>{trainer.name}</h2><p>{trainer.specialty}</p><dl className="policy-list"><div><dt>Certifications</dt><dd>{trainer.certifications}</dd></div><div><dt>Experience</dt><dd>{trainer.experience}</dd></div></dl><p>{trainer.philosophy}</p><Link className="button" href={'/contact?intent=consultation&coach=' + encodeURIComponent(trainer.name)}>Book a Consultation</Link></div>
    </article>)}</div> : <div className="info-block"><h2>Trainer profiles</h2><p>Trainer names, certifications and experience are awaiting confirmation.</p><Link className="button" href="/contact?intent=consultation">Book a Consultation</Link></div>}
  </div>
}

function GalleryPage() {
  const approvedPhotos = gym.stories.flatMap(story => [
    ...(story.before ? [{ image: story.before, alt: story.name + ' before training', category: 'Member Transformations' }] : []),
    ...(story.after ? [{ image: story.after, alt: story.name + ' after training', category: 'Member Transformations' }] : []),
  ])
  const items = [...gym.gallery, ...approvedPhotos]
  return <div className="container section">
    {!items.length && <p className="sample-note">Reference photography. Photos of {gym.name} will appear once supplied.</p>}
    <Gallery items={items.length ? items : referenceGallery} categories={galleryCategories} />
  </div>
}

function Legal({ privacy }: { privacy: boolean }) {
  return <div className="container section prose">{privacy ? <>
    <h2>Enquiry information</h2><p>The enquiry form collects the contact details, fitness goals and visit preferences you choose to provide. When online submissions are enabled, this information is sent to the gym’s enquiry system so the team can respond. The website uses a protected network identifier to limit repeated submissions.</p>
    <h2>External services</h2><p>WhatsApp opens a prefilled message when available. Review the details before sending. Links to maps and social media take you to services with their own privacy practices.</p>
    <p><Link className="text-link" href="/contact">Contact the Gym</Link> for questions about handling your information.</p>
  </> : <>
    <h2>Enquiries and membership</h2><p>A website enquiry is a request for the gym to contact you. Confirm fees, access and membership terms with the gym before making a payment.</p>
    <p>See <Link className="text-link" href="/membership">Membership &amp; Fees</Link> for the published rates and available policy details.</p>
  </>}</div>
}

export default async function SectionPage({ params }: Props) {
  const { section } = await params
  if (!Object.hasOwn(sections, section)) notFound()
  const key = section as Section
  const entry = sections[key]
  const content = { about: About, facilities: Facilities, programs: Programs, trainers: Trainers, gallery: GalleryPage, privacy: () => <Legal privacy />, terms: () => <Legal privacy={false} /> }
  const Content = content[key]
  return <><PageHead label={entry.label} title={entry.title}><p>{entry.description}</p></PageHead><Content />{key !== 'privacy' && key !== 'terms' && <FinalCTA />}</>
}
