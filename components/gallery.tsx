'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type GalleryItem = { image: string; alt: string; category: string }

export function Gallery({ items, categories }: { items: GalleryItem[]; categories: string[] }) {
  const [category, setCategory] = useState('All')
  const [active, setActive] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const filtered = category === 'All' ? items : items.filter(item => item.category === category)
  const current = active === null ? undefined : filtered[active]

  useEffect(() => {
    const element = dialog.current
    if (current && element && !element.open) element.showModal()
  }, [current])

  function step(amount: number) {
    setActive(index => index === null ? null : (index + amount + filtered.length) % filtered.length)
  }

  return <>
    <div className="filter" aria-label="Gallery filters">{['All', ...categories].map(value => <button className="button outline" key={value} type="button" aria-pressed={value === category} onClick={() => setCategory(value)}>{value}</button>)}</div>
    {filtered.length ? <div className="gallery-grid">{filtered.map((item, index) => <button className="gallery-tile" key={item.image} type="button" onClick={event => { opener.current = event.currentTarget; setActive(index) }}>
      <Image src={item.image} alt={item.alt} width={800} height={650} sizes="(max-width: 650px) 90vw, 45vw" />
      <span>{item.category}</span>
    </button>)}</div> : <p role="status">There are no published photos in this category yet.</p>}
    <dialog ref={dialog} className="lightbox" aria-label="Gallery image viewer" onClose={() => { setActive(null); opener.current?.focus() }} onKeyDown={event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1) }
      if (event.key === 'ArrowRight') { event.preventDefault(); step(1) }
    }}>
      {current && <>
        <button type="button" className="icon-button lightbox-close" aria-label="Close viewer" onClick={() => dialog.current?.close()} autoFocus><X /></button>
        <Image src={current.image} alt={current.alt} width={1400} height={1000} sizes="90vw" />
        <div className="lightbox-controls">
          <button type="button" className="icon-button" aria-label="Previous image" onClick={() => step(-1)} disabled={filtered.length < 2}><ChevronLeft /></button>
          <p aria-live="polite">{(active ?? 0) + 1} / {filtered.length} · {current.alt}</p>
          <button type="button" className="icon-button" aria-label="Next image" onClick={() => step(1)} disabled={filtered.length < 2}><ChevronRight /></button>
        </div>
      </>}
    </dialog>
  </>
}
