import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircleIcon } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { RelatedLinks } from '@/components/RelatedLinks'
import { Faq } from '@/components/home/Faq'
import { serviceSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Website laten maken Tilburg – vanaf €49/mnd | Elly Apps',
  description: 'Website laten maken in Tilburg? Elly Apps bouwt websites met basis SEO voor ondernemers in Tilburg. Vanaf €49 per maand. Vraag een gratis scan aan.',
  alternates: { canonical: 'https://elly-apps.nl/stad/tilburg' },
  openGraph: {
    type: 'website',
    url: 'https://elly-apps.nl/stad/tilburg',
    title: 'Website laten maken Tilburg – vanaf €49/mnd | Elly Apps',
    description: 'Website laten maken in Tilburg? Elly Apps bouwt websites met basis SEO voor ondernemers in Tilburg. Vanaf €49 per maand. Vraag een gratis scan aan.',
    siteName: 'Elly Apps & Websites',
    locale: 'nl_NL',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Elly Apps & Websites' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website laten maken Tilburg – vanaf €49/mnd | Elly Apps',
    description: 'Website laten maken in Tilburg? Elly Apps bouwt websites met basis SEO voor ondernemers in Tilburg. Vanaf €49 per maand. Vraag een gratis scan aan.',
    images: ['/og-image.png'],
  },
}

const faq = [
  { q: 'Hoe zorg je dat ik gevonden word in Tilburg op Google?', a: 'In het Groei pakket en hoger optimaliseren wij uw website specifiek voor Tilburg en omgeving. Wij verwerken dan lokale zoektermen zoals "website laten maken Tilburg" in uw paginateksten, titels en meta descriptions. Ook zorgen wij dat uw Google Business-profiel correct is ingesteld.' },
  { q: 'Hoe snel kan mijn website live staan in Tilburg?', a: 'Gemiddeld staat uw website binnen twee weken live. Na een kort intakegesprek verwerken wij alles voor u.' },
  { q: 'Maken jullie websites voor alle branches in Tilburg?', a: 'Ja, absoluut. We bouwen websites voor alle soorten Tilburgse bedrijven — van restaurants en winkels tot loodgieters, kappers, accountants en MKB-bedrijven.' },
  { q: 'Is een website voor een klein Tilburgs bedrijf betaalbaar?', a: 'Absoluut. Onze websites beginnen vanaf €49 per maand excl. BTW met een eenmalige setup van €299, inclusief hosting, onderhoud en basis SEO.' },
  { q: 'Werken jullie ook in de regio rondom Tilburg?', a: 'Ja, we bedienen ook ondernemers in Waalwijk, Dongen, Goirle, Gilze en omliggende gemeenten rondom Tilburg. Ook wijken als Reeshof, Berkel-Enschot en Udenhout bedienen wij.' },
  { q: 'Kan ik ook een webshop laten maken in Tilburg?', a: 'Ja, we bouwen ook webshops voor Tilburgse ondernemers — snel, veilig en goed vindbaar in Google Tilburg.' },
]

// Schema komt uit dezelfde items als de zichtbare FAQ, zodat ze altijd gelijk lopen
const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

const serviceJsonLd = serviceSchema({
  name: 'Website laten maken in Tilburg',
  url: 'https://elly-apps.nl/stad/tilburg',
  description: 'Website laten maken in Tilburg? Elly Apps bouwt websites met basis SEO voor ondernemers in Tilburg. Vanaf €49 per maand. Vraag een gratis scan aan.',
  areaServed: { '@type': 'City', name: 'Tilburg' },
})

export default function TilburgPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12 pb-12 md:pt-20 md:pb-16 bg-surface">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm text-brand-strong font-medium mb-2">Tilburg</p>
          <h1 className="h1 text-ink">Website laten maken in Tilburg</h1>
          <p className="body-lg text-muted mt-4">Elly Apps bouwt professionele websites voor Tilburgse ondernemers — snel, betaalbaar en volledig ontzorgd.</p>
        </div>
      </section>

      {/* Tekst */}
      <section className="section px-4 sm:px-6 lg:px-8 bg-bg">
        <div className="max-w-4xl mx-auto space-y-5 body text-muted">
          <p>Tilburg is de zesde stad van Nederland en een van de snelst groeiende steden van Noord-Brabant. Met een actieve maakindustrie en een groeiende dienstensector is de concurrentie groot. Klanten zoeken altijd eerst online voordat ze contact opnemen.</p>
          <p>Elly Apps bouwt voor Tilburgse ondernemers websites met basis SEO; lokale vindbaarheid pakken wij aan in het Groei pakket en hoger. Wij werken met een AI-gedreven aanpak. Van het centrum tot Reeshof, Berkel-Enschot en Udenhout — wij helpen klanten u te vinden.</p>
          <p>Een effectieve website voor een Tilburgs bedrijf bevat altijd een duidelijke omschrijving van uw diensten, uw werkgebied in Tilburg en omgeving, klantbeoordelingen, en een contactformulier. Lokale SEO-optimalisatie zit in het Groei pakket en hoger. In het Groei pakket en hoger voegen wij lokale content toe zodat u optimaal vindbaar bent, ook in de regio Waalwijk, Dongen en Goirle. Onze websites zijn volledig beheerd: hosting, SSL, updates en technisch onderhoud zijn inbegrepen.</p>
        </div>
      </section>

      {/* Kenmerken */}
      <section className="section px-4 sm:px-6 lg:px-8 bg-surface" aria-label="Kenmerken">
        <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {['Basis SEO; lokale SEO in het Groei en Pro pakket', 'Mobielvriendelijk en snel', 'Google Business optimalisatie in het Groei pakket en hoger', 'Hosting, SSL en onderhoud inbegrepen', 'Professioneel ontwerp op maat'].map((f) => (
            <div key={f} className="flex items-center gap-3 body text-ink"><CheckCircleIcon className="size-5 text-brand shrink-0" aria-hidden="true" />{f}</div>
          ))}
        </div>
      </section>

      <Faq items={faq} title="Veelgestelde vragen over website laten maken in Tilburg" className="bg-bg" />

      <RelatedLinks
        id="gerelateerd-titel"
        title="Gerelateerde pagina's"
        className="bg-bg"
        links={[
          { label: "Website laten maken in Noord-Brabant", href: "/werkgebied/noord-brabant" },
          { label: "Website laten maken in Eindhoven", href: "/stad/eindhoven" },
          { label: "Website laten maken in Breda", href: "/stad/breda" },
          { label: "Website laten maken in Den Bosch", href: "/stad/den-bosch" },
          { label: "App laten maken in Tilburg", href: "/apps/tilburg" },
          { label: "App ontwikkelaar Tilburg", href: "/apps/app-ontwikkelaar-tilburg" },
          { label: "Website laten maken en beheren", href: "/diensten/websites" },
        ]}
      />

      {/* CTA */}
      <section className="section px-4 sm:px-6 lg:px-8 bg-navy" aria-labelledby="afsluiting-titel">
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="afsluiting-titel" className="h2 text-on-navy">Actief in Tilburg? Wij helpen u groeien.</h2>
          <p className="body-lg text-navy-muted mt-4">Vraag een gratis websitescan aan en ontdek uw kansen in Tilburg.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/gratis-websitescan" className={buttonVariants({ size: 'lg' })}>Gratis websitescan</Link>
            <Link href="/prijzen" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>Bekijk prijzen</Link>
          </div>
        </div>
      </section>
    </>
  )
}
