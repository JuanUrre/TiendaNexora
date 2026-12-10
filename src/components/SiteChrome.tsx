'use client'

import Link from 'next/link'
import { useState } from 'react'
import NexoraLogo from '@/components/NexoraLogo'

const nav = [
  ['Inicio', '/'],
  ['Tienda', '/tienda'],
  ['iPhone', '/tienda?categoria=iphone'],
  ['AirPods', '/tienda?categoria=audio'],
  ['Accesorios', '/tienda?categoria=accesorios'],
  ['Cámaras', '/tienda?categoria=seguridad'],
  ['Soporte', '/soporte'],
]

function Icon({ name }: { name: 'menu' | 'search' | 'user' | 'bag' | 'close' }) {
  const paths = {
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5.5 20c.8-4 3-6 6.5-6s5.7 2 6.5 6" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    close: <path d="m6 6 12 12M18 6 6 18" />,
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-none stroke-current stroke-[1.7]">
      {paths[name]}
    </svg>
  )
}

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 mx-auto flex h-14 max-w-[1440px] items-center justify-between border-b border-white/30 bg-white/80 px-4 backdrop-blur-2xl md:top-3 md:h-14 md:rounded-2xl md:border md:border-black/5 md:px-6 md:shadow-[0_12px_40px_rgba(15,23,42,.07)]">
        <NexoraLogo />
        <nav className="hidden items-center gap-5 xl:flex">
          {nav.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="text-[12px] font-medium text-slate-600 transition hover:text-blue-600"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button
            aria-label="Buscar"
            onClick={() => setSearchOpen(!searchOpen)}
            className="rounded-full p-2.5 transition hover:bg-slate-100"
          >
            <Icon name="search" />
          </button>
          <Link
            href="/admin"
            aria-label="Cuenta y administración"
            className="hidden rounded-full p-2.5 transition hover:bg-slate-100 sm:block"
          >
            <Icon name="user" />
          </Link>
          <Link
            href="/tienda#carrito"
            aria-label="Carrito"
            className="rounded-full p-2.5 transition hover:bg-slate-100"
          >
            <Icon name="bag" />
          </Link>
          <button
            aria-label="Menú"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2.5 transition hover:bg-slate-100 xl:hidden"
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
        {searchOpen && (
          <form
            action="/tienda"
            className="absolute inset-x-3 top-[66px] mx-auto flex max-w-2xl items-center gap-3 rounded-2xl border border-black/5 bg-white p-3 shadow-2xl"
          >
            <Icon name="search" />
            <input
              name="q"
              autoFocus
              placeholder="Buscar productos Nexora"
              className="w-full bg-transparent text-sm outline-none"
            />
            <button className="rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white">
              Buscar
            </button>
          </form>
        )}
      </header>
      {menuOpen && (
        <nav className="fixed inset-x-0 top-14 z-40 grid gap-1 border-b border-black/5 bg-white/95 p-5 pt-6 shadow-xl backdrop-blur-xl xl:hidden">
          {nav.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 text-lg font-semibold hover:bg-slate-100"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
      {children}
      <Footer />
    </>
  )
}

function Footer() {
  return (
    <footer className="bg-[#071022] px-6 py-16 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-5 brightness-0 invert">
            <NexoraLogo />
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-400">
            Tecnología sin límites. Productos seleccionados, seguridad y soporte especializado desde
            Colombia.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Productos</h3>
          <div className="grid gap-2 text-sm text-slate-400">
            <Link href="/tienda">Tienda</Link>
            <Link href="/tienda?categoria=iphone">iPhone</Link>
            <Link href="/tienda?categoria=audio">AirPods</Link>
            <Link href="/tienda?categoria=seguridad">Cámaras</Link>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Nexora</h3>
          <div className="grid gap-2 text-sm text-slate-400">
            <Link href="/soporte">Servicio técnico</Link>
            <Link href="/admin">Administración</Link>
            <span>Preguntas frecuentes</span>
            <span>Garantías</span>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Conversemos</h3>
          <div className="grid gap-2 text-sm text-slate-400">
            <a href="https://wa.me/573000000000">WhatsApp</a>
            <span>Instagram</span>
            <span>Facebook</span>
            <span>TikTok</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
        <span>© 2026 Nexora. Datos y condiciones comerciales de demostración.</span>
        <span>Privacidad · Términos · Envíos y devoluciones</span>
      </div>
    </footer>
  )
}
