'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Dumbbell, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { gym, nav } from '@/lib/gym'

export function Brand() {
  return <Link className="brand" href="/">
    <span className="brand-icon"><Dumbbell size={23} aria-hidden="true" /></span>
    <span>{gym.name}<small>STRENGTH &amp; CONDITIONING</small></span>
  </Link>
}

export function Navigation() {
  const path = usePathname()
  const [menu, setMenu] = useState<{ path: string; open: boolean }>({ path, open: false })
  const open = menu.path === path && menu.open
  useEffect(() => {
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape' && open) {
        setMenu({ path, open: false })
        document.getElementById('menu-toggle')?.focus()
      }
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open, path])
  return <header className="topbar">
    <div className="container topbar-inner">
      <Brand />
      <button id="menu-toggle" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setMenu({ path, open: !open })}>{open ? <X /> : <Menu />}</button>
      <nav id="main-nav" className={open ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        {nav.map(([href, label]) => <Link href={href} key={href} aria-current={path === href ? 'page' : undefined} onClick={() => setMenu({ path, open: false })}>{label}</Link>)}
      </nav>
      <Link href="/contact?intent=join" className="button nav-join">Join Now</Link>
    </div>
  </header>
}
