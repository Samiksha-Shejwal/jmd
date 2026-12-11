import Image from 'next/image'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type PageHeroProps = {
  eyebrow: string
  title: string
  description?: string
  image?: { src: string; alt: string }
  children?: ReactNode
}

export function PageHero({ eyebrow, title, description, image, children }: PageHeroProps) {
  return (
    <section aria-labelledby="page-hero-heading" className="bg-white pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div
        className={cn(
          'mx-auto grid max-w-7xl gap-12 px-5 lg:px-8',
          image && 'lg:grid-cols-12 lg:items-center lg:gap-16',
        )}
      >
        <div className={cn(image && 'lg:col-span-6')}>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-charcoal/70">{eyebrow}</p>
          <h1
            id="page-hero-heading"
            className="mt-5 font-serif text-5xl leading-[1.05] text-balance sm:text-6xl"
          >
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/75">{description}</p>
          )}
          {children && <div className="mt-10">{children}</div>}
        </div>
        {image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white lg:col-span-6">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}
