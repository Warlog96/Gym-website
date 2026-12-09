import Link from 'next/link'
import { Crosshair } from 'lucide-react'
import { FinalCTA, Photo } from '@/components/shared'
import { PriceTable, SampleNotice } from '@/components/membership'
import { Reveal } from '@/components/reveal'
import { gym, programs } from '@/lib/gym'

export default function Home() {
  return <>
    <section className="hero">
      <Photo src={gym.heroImage} alt="" className="hero-image" sizes="(max-width: 760px) 100vw, 78vw" priority />
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-content">
        <p className="eyebrow"><span /> Strength &amp; Conditioning</p>
        <h1>The future<br />of strength<br /><em>starts here.</em></h1>
        <p className="hero-description">A space built for those who show up, push limits and become stronger every day.</p>
        <div className="buttons"><Link className="button" href="/membership">Explore Memberships</Link><Link className="button outline" href="/facilities">Tour the Gym</Link></div>
      </div>
      <div className="viewfinder" aria-hidden="true"><Crosshair size={27} /></div>
    </section>
    <div className="brand-strip"><div className="container"><span>{gym.tagline}</span><Link href="/programs">Explore Training</Link></div></div>
    <section className="section light"><div className="container editorial">
      <div><Photo src={gym.introPhoto.image} alt={gym.introPhoto.alt} className="editorial-photo" />{gym.introPhoto.caption && <p className="caption">{gym.introPhoto.caption}</p>}</div>
      <Reveal><p className="eyebrow"><span /> The {gym.name} approach</p>
        <h2>More than a gym.<br />A culture of <em>strength.</em></h2>
        <p>Good training starts with a routine you can return to. Build sound technique, progress at your own pace and share the floor with people working toward their own goals.</p>
        <Link className="text-link" href="/about">About {gym.name}</Link>
      </Reveal>
    </div></section>
    <section className="container section">
      <div className="section-line"><div><p className="eyebrow"><span /> Training programs</p><h2>Train with purpose.</h2></div><Link className="text-link" href="/programs">All Training Programs</Link></div>
      <div className="program-grid">
        {programs.map(program => <article className="program" key={program.name}><Photo src={'/photos/' + program.image + '.jpg'} alt="" /><div><h3>{program.name}</h3><p>{program.description}</p><Link className="text-link" href={'/contact?program=' + encodeURIComponent(program.name)}>Enquire</Link></div></article>)}
      </div>
    </section>
    <section className="section rules"><div className="container">
      <div className="section-line"><div><p className="eyebrow"><span /> Membership & Fees</p><h2>Choose your term.</h2></div><Link className="button outline" href="/membership">View Complete Rate Sheet</Link></div>
      <SampleNotice /><PriceTable />
    </div></section>
    <section className="section light"><div className="container index-list">
      <article><h2>The training floor</h2><p>{gym.facilities.length ? gym.facilities.map(item => item.name).join(' · ') : 'The facility and equipment list is awaiting confirmation.'}</p><Link className="text-link" href="/facilities">Explore Facilities</Link></article>
      <article><h2>Meet the trainers</h2><p>{gym.trainers.length ? gym.trainers.map(trainer => trainer.name + ' · ' + trainer.specialty).join(' / ') : 'Trainer profiles are awaiting confirmation.'}</p><Link className="text-link" href="/trainers">View Trainers</Link></article>
      <article><h2>Member stories</h2>{gym.stories.length ? gym.stories.map(story => <blockquote key={story.name}><p>{story.quote}</p><cite>{story.name}</cite></blockquote>) : <p>Member transformations and reviews will appear here once approved for publication.</p>}<Link className="text-link" href="/gallery">View Gallery</Link></article>
    </div></section>
    <FinalCTA />
  </>
}
