import type { Metadata } from 'next'
import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { RelatedLinks } from '@/components/RelatedLinks'
import { organizationRef } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Website laten maken voor een loodgieter in 2026 | Elly Apps',
  description: 'Een website laten maken als loodgieter? Ontdek wat een professionele loodgieterwebsite moet hebben en hoe Elly Apps u helpt vanaf €49 per maand.',
  alternates: { canonical: 'https://elly-apps.nl/blog/loodgieter' },
  openGraph: {
    type: 'website',
    url: 'https://elly-apps.nl/blog/loodgieter',
    title: 'Website laten maken voor een loodgieter in 2026 | Elly Apps',
    description: 'Een website laten maken als loodgieter? Ontdek wat een professionele loodgieterwebsite moet hebben en hoe Elly Apps u helpt vanaf €49 per maand.',
    siteName: 'Elly Apps & Websites',
    locale: 'nl_NL',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Elly Apps & Websites' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website laten maken voor een loodgieter in 2026 | Elly Apps',
    description: 'Een website laten maken als loodgieter? Ontdek wat een professionele loodgieterwebsite moet hebben en hoe Elly Apps u helpt vanaf €49 per maand.',
    images: ['/og-image.png'],
  },
}

const schema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: 'Website laten maken voor een loodgieter — zo wordt u beter gevonden in Google',
  description: 'Een website laten maken als loodgieter? Ontdek wat een professionele loodgieterwebsite moet hebben en hoe Elly Apps u helpt vanaf €49 per maand.',
  author: organizationRef,
  publisher: { ...organizationRef, logo: { '@type': 'ImageObject', url: 'https://elly-apps.nl/elly-logo.png' } },
  mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://elly-apps.nl/blog/loodgieter' },
  inLanguage: 'nl-NL',
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://elly-apps.nl/' },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://elly-apps.nl/blog' },
    { '@type': 'ListItem', position: 3, name: 'Website laten maken voor een loodgieter', item: 'https://elly-apps.nl/blog/loodgieter' },
  ],
}

export default function BlogLoodgieterPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="px-4 sm:px-6 lg:px-8 pt-12 pb-12 md:pt-20 md:pb-16 bg-surface">
        <div className="max-w-3xl mx-auto">
          <nav className="text-sm text-muted mb-6">
            <Link href="/" className="hover:text-brand-strong">Home</Link>
            {' / '}
            <Link href="/blog" className="hover:text-brand-strong">Blog</Link>
            {' / '}
            <span>Website laten maken voor een loodgieter</span>
          </nav>

          <h1 className="h1 text-ink">
            Website laten maken voor een loodgieter — zo wordt u beter gevonden in Google
          </h1>
        </div>
      </section>

      <section className="section px-4 sm:px-6 lg:px-8 bg-bg">
        <div className="max-w-3xl mx-auto artikel">
          <section>
            <h2>Klanten zoeken online naar een loodgieter</h2>
            <p>
              Wanneer een klant een lekkage heeft of de cv-ketel het begeeft, grijpt hij direct naar zijn telefoon. Hij zoekt op Google naar &quot;loodgieter + plaatsnaam&quot; en belt de eerste die hij ziet. Als uw bedrijf niet goed vindbaar is in Google, mist u die klant. Een professionele website is voor loodgieters daarmee geen luxe maar pure noodzaak.
            </p>
          </section>

          <section>
            <h2>Wat moet een goede loodgieterwebsite bevatten?</h2>
            <p>
              Een effectieve website voor een loodgietersbedrijf bevat altijd een duidelijk telefoonnummer bovenin de pagina, een overzicht van uw diensten zoals lekkages, cv-ketel onderhoud en ontstopping, uw werkgebied, klantbeoordelingen en een contactformulier. Daarnaast is snelheid cruciaal — een trage website verliest bezoekers voordat ze zelfs uw telefoonnummer zien.
            </p>
          </section>

          <section>
            <h2>Waarom lokale SEO zo belangrijk is voor loodgieters</h2>
            <p>
              De meeste loodgieters werken in een bepaalde regio. Google weet dit en toont lokale resultaten aan mensen in uw buurt. Door uw website te optimaliseren voor zoektermen als &quot;loodgieter Amsterdam&quot; of &quot;cv-ketel storing Utrecht&quot; verschijnt u precies wanneer klanten u nodig hebben. Bij Elly Apps is lokale SEO standaard inbegrepen in het Groei pakket.
            </p>
          </section>

          <section>
            <h2>Wat kost een website voor een loodgieter bij Elly Apps?</h2>
            <p>
              Bij Elly Apps kunt u een{' '}
              <Link href="/branche/loodgieter" className="text-brand-strong underline hover:no-underline">professionele website laten maken als loodgieter</Link>
              {' '}vanaf €49 per maand excl. BTW inclusief hosting, onderhoud en basis SEO. Wilt u ook lokale vindbaarheid in meerdere steden? Dan is het Groei pakket voor €199 per maand de slimste keuze — inclusief stadspagina&apos;s en Google Business optimalisatie.
            </p>
          </section>

          <section>
            <h2>Binnen twee weken online</h2>
            <p>
              Wij leveren uw loodgieterwebsite gemiddeld binnen twee weken op. U hoeft zelf niets te regelen — wij verzorgen het ontwerp, de hosting en de SEO. U focust op uw klanten, wij werken aan uw online vindbaarheid.
            </p>
          </section>

          <section>
            <h2>Conclusie</h2>
            <p>
              Als loodgieter is een professionele website één van de beste investeringen die u kunt doen. Het helpt u om aanvragen uit uw regio te ontvangen. Vraag vandaag nog uw gratis websitescan aan en ontdek hoe u beter gevonden wordt in Google.
            </p>
          </section>
        </div>
      </section>

      <RelatedLinks
        id="gerelateerd-titel"
        title="Gerelateerde artikelen"
        narrow
        links={[
          { label: "Website laten maken voor een kapper in 2026", href: "/blog/kapper" },
          { label: "Website laten maken voor een restaurant in 2026", href: "/blog/restaurant" },
          { label: "Website laten maken en beheren", href: "/diensten/websites" },
          { label: "Wat kost een website laten maken in 2026?", href: "/blog/wat-kost-een-website" },
        ]}
      />

      <section className="section px-4 sm:px-6 lg:px-8 bg-navy" aria-labelledby="afsluiting-titel">
        <div className="max-w-3xl mx-auto text-center">
          <h2 id="afsluiting-titel" className="h2 text-on-navy">Klaar om beter gevonden te worden in Google?</h2>
          <p className="body-lg text-navy-muted mt-4">Ontvang binnen één werkdag een gratis analyse van uw huidige website met concrete verbeterpunten.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/gratis-websitescan" className={buttonVariants({ size: 'lg' })}>
              Vraag uw gratis websitescan aan
            </Link>
            <Link href="/prijzen" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
              Bekijk prijzen
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
