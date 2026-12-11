import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Link from 'next/link'
import { Logo } from '@/components/layout/logo'
import { SocialLinks } from '@/components/layout/social-links'
import { CALL_HREF, FOOTER_LINKS, GENERAL_ENQUIRY_MESSAGE, SITE, whatsappUrl } from '@/lib/site'

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-white text-charcoal">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:px-8 lg:py-20">
        <div className="lg:col-span-5">
          <Logo />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-charcoal/75">{SITE.description}</p>
          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-charcoal/70">
            Zero Brokerage Fees, subject to applicable terms
          </p>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        <nav aria-label="Footer" className="lg:col-span-3">
          <h2 className="text-xs uppercase tracking-[0.25em] text-charcoal/70">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-charcoal/80 transition-colors hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-xs uppercase tracking-[0.25em] text-charcoal/70">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-charcoal/60" />
              <a href={CALL_HREF} className="text-charcoal/80 transition-colors hover:text-gold">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <MessageCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-charcoal/60" />
              <a
                href={whatsappUrl(GENERAL_ENQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-charcoal/80 transition-colors hover:text-gold"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-charcoal/60" />
              <a href={`mailto:${SITE.email}`} className="break-all text-charcoal/80 transition-colors hover:text-gold">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-charcoal/60" />
              <address className="text-charcoal/80 not-italic leading-relaxed">{SITE.address}</address>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-charcoal/60 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            &copy; {currentYear} {SITE.name}. All rights reserved.
          </p>
          <p>Brokerage terms apply as confirmed by the agency.</p>
        </div>
      </div>
    </footer>
  )
}
