'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import ProductCard from '@/components/ProductCard'
import type { CatalogProduct } from '@/lib/catalog'

const money = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

export default function HomeExperience({ products }: { products: CatalogProduct[] }) {
  const [scroll, setScroll] = useState(0)
  useEffect(() => {
    const update = () => setScroll(window.scrollY)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <main className="overflow-hidden pt-14">
      <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-[#030713] text-white md:items-center">
        <Image
          src="/nexora/hero-products.png"
          alt="Selección premium de tecnología Nexora"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center opacity-80"
          style={{
            transform: `scale(${1 + Math.min(scroll, 700) / 6000}) translateY(${Math.min(scroll, 500) * 0.04}px)`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,7,19,.93)_0%,rgba(3,7,19,.48)_45%,rgba(3,7,19,.1)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#030713] to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-32 md:pb-24">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium backdrop-blur-xl">
            <span className="size-1.5 rounded-full bg-blue-400 shadow-[0_0_16px_#60a5fa]" /> NEXORA
            — Tecnología sin límites
          </div>
          <h1 className="max-w-4xl text-[clamp(3.4rem,8vw,8.8rem)] font-black leading-[.86] tracking-[-.065em]">
            La tecnología,
            <br />
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-cyan-300 bg-clip-text text-transparent">
              a otro nivel.
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-base leading-7 text-slate-300 md:text-xl">
            Descubre productos extraordinarios y soluciones tecnológicas diseñadas para transformar
            tu día a día.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tienda"
              className="rounded-full bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:scale-105"
            >
              Explorar productos
            </Link>
            <Link
              href="/soporte"
              className="rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-bold backdrop-blur transition hover:bg-white/20"
            >
              Descubrir servicios
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Selección Nexora</span>
              <h2 className="section-title max-w-3xl">Tecnología elegida para hacer más.</h2>
            </div>
            <Link href="/tienda" className="text-sm font-bold text-blue-600">
              Ver todo el catálogo →
            </Link>
          </div>
          {products.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {products.slice(0, 6).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <EmptyCatalog />
          )}
        </div>
      </section>

      <section className="bg-[#050914] px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div className="relative min-h-[560px] overflow-hidden rounded-[40px] bg-gradient-to-br from-[#0d2a68] to-[#030610] p-8 md:p-12">
            <span className="eyebrow text-blue-300">iPhone</span>
            <h2 className="mt-4 text-5xl font-bold tracking-[-.05em] md:text-7xl">
              Poder que se siente.
              <br />
              Diseño que se recuerda.
            </h2>
            <p className="mt-5 max-w-lg text-slate-300">
              Una experiencia visual oscura, precisa y envolvente para conocer cada detalle.
            </p>
            <div className="absolute inset-x-0 bottom-0 h-72">
              <Image
                src="/nexora/hero-products.png"
                alt="Smartphone premium"
                fill
                unoptimized
                sizes="50vw"
                className="object-cover object-center [mask-image:linear-gradient(to_bottom,transparent,black_35%)]"
              />
            </div>
          </div>
          <div className="grid gap-8">
            <div className="rounded-[40px] bg-[#f3f6fa] p-8 text-slate-950 md:p-12">
              <span className="eyebrow">AirPods</span>
              <h2 className="mt-3 text-4xl font-bold tracking-[-.04em]">
                El sonido se vuelve espacio.
              </h2>
              <p className="mt-4 text-slate-500">
                Ligereza, comodidad y una presentación que parece flotar.
              </p>
              <Link
                href="/tienda?categoria=audio"
                className="mt-8 inline-block rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
              >
                Explorar audio
              </Link>
            </div>
            <div className="rounded-[40px] bg-gradient-to-br from-blue-600 to-indigo-900 p-8 md:p-12">
              <span className="eyebrow text-blue-200">Seguridad</span>
              <h2 className="mt-3 text-4xl font-bold tracking-[-.04em]">
                Tu mundo, siempre a la vista.
              </h2>
              <p className="mt-4 text-blue-100">
                Cámaras y conectividad con instalación especializada.
              </p>
              <Link
                href="/soporte"
                className="mt-8 inline-block rounded-full bg-white px-5 py-3 text-sm font-semibold text-blue-800"
              >
                Cotizar instalación
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#eef3f8] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <span className="eyebrow">Lo nuevo</span>
          <h2 className="section-title">Descubre antes. Disfruta primero.</h2>
        </div>
        <div className="hide-scrollbar mt-10 flex snap-x gap-5 overflow-x-auto px-[max(1.5rem,calc((100vw-80rem)/2))] pb-6">
          {[
            'Nuevos lanzamientos',
            'Promociones seleccionadas',
            'Tecnología para regalar',
            'Instalación profesional',
          ].map((title, index) => (
            <article
              key={title}
              className="min-w-[82vw] snap-center rounded-[32px] bg-white p-8 shadow-sm sm:min-w-[380px]"
            >
              <div className="mb-12 text-xs font-bold uppercase tracking-[.18em] text-blue-600">
                0{index + 1}
              </div>
              <h3 className="text-3xl font-bold tracking-tight">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Contenido demostrativo y reemplazable desde la administración de Nexora.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <span className="eyebrow">Experiencia Nexora</span>
          <h2 className="section-title mx-auto max-w-4xl">
            No entregamos sólo tecnología.
            <br />
            Entregamos tranquilidad.
          </h2>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[32px] bg-slate-200 md:grid-cols-5">
            {[
              ['01', 'Tecnología de calidad'],
              ['02', 'Atención personalizada'],
              ['03', 'Soporte especializado'],
              ['04', 'Compras seguras'],
              ['05', 'Garantía y respaldo'],
            ].map(([n, t]) => (
              <div key={n} className="bg-white p-7 text-left">
                <span className="text-xs font-bold text-blue-600">{n}</span>
                <h3 className="mt-10 text-lg font-bold">{t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {products[0] && (
        <section className="bg-blue-600 px-6 py-20 text-white">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[.2em] text-blue-200">
                Producto destacado
              </span>
              <h2 className="mt-3 text-4xl font-bold">{products[0].name}</h2>
              <p className="mt-2 text-blue-100">Desde {money.format(products[0].price)}</p>
            </div>
            <Link
              href={`/producto/${products[0].slug}`}
              className="w-fit rounded-full bg-white px-7 py-4 text-sm font-bold text-blue-700"
            >
              Vivir la experiencia
            </Link>
          </div>
        </section>
      )}
    </main>
  )
}

function EmptyCatalog() {
  return (
    <div className="rounded-[32px] border border-dashed border-slate-300 p-12 text-center">
      <h3 className="text-2xl font-bold">El catálogo se está preparando.</h3>
      <p className="mt-2 text-slate-500">
        Los productos aparecerán aquí cuando se publiquen desde Payload.
      </p>
    </div>
  )
}
