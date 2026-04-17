import ContactForm, { ContactFormValues } from '@/components/ContactForm'
import Image from 'next/image'
import Link from 'next/link'
import styles from './page.module.css'

// ── Static data ───────────────────────────────────────────────────────────────

const stats = [
  { number: '1200+', label: 'Biens vendus' },
  { number: '26',    label: "Années d'expérience" },
  { number: '98%',   label: 'Clients satisfaits' },
  { number: '12',    label: 'Agences en région' },
]

const listings = [
  {
    id: 1,
    badge: 'Exclusivité',
    name: 'Appartement Le Marais',
    location: 'Paris 4e · 142 m²',
    price: '1 850 000 €',
    rooms: '4 ch.',
    extra: '2 sdb',
    img: '/images/listing-marais.jpg',
    alt: 'Appartement Le Marais',
  },
  {
    id: 2,
    badge: 'Nouveau',
    name: 'Villa avec parc',
    location: 'Versailles · 380 m²',
    price: '3 200 000 €',
    rooms: '6 ch.',
    extra: '2 500 m² terrain',
    img: '/images/listing-villa.jpg',
    alt: 'Villa avec parc à Versailles',
  },
  {
    id: 3,
    badge: 'Coup de cœur',
    name: 'Loft Oberkampf',
    location: 'Paris 11e · 98 m²',
    price: '980 000 €',
    rooms: '2 ch.',
    extra: 'Terrasse',
    img: '/images/listing-loft.jpg',
    alt: 'Loft Oberkampf Paris',
  },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default function HomePage() {
  async function handleContact(values: ContactFormValues) {
    'use server'
    // Replace with your actual server action / API call
    console.log('Contact form submitted:', values)
  }

  return (
      <>
        {/* ── NAV ── */}
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLogo}>
            PIERRE<span>&</span>ASSOCIÉS
          </Link>
          <ul className={styles.navLinks}>
            <li><Link href="/acheter">Acheter</Link></li>
            <li><Link href="/vendre">Vendre</Link></li>
            <li><Link href="/estimer">Estimer</Link></li>
            <li><Link href="#contact">Contact</Link></li>
          </ul>
          <Link href="#contact" className={styles.navCta}>
            Prendre RDV
          </Link>
        </nav>

        <main>

          {/* ── HERO ── */}
          <section className={styles.hero}>
            <div className={styles.heroBg}>
              <Image
                  src="/images/hero.jpg"
                  alt="Intérieur maison de luxe"
                  fill
                  priority
                  style={{ objectFit: 'cover' }}
              />
              <div className={styles.heroOverlay} />
            </div>

            <div className={styles.heroContent}>
              <div className={styles.heroTag}>Agence premium · Paris &amp; Île-de-France</div>
              <h1 className={styles.heroTitle}>
                L'immobilier d'<em>exception</em><br />au service de vos projets
              </h1>
              <p className={styles.heroSub}>
                Depuis 1998, nous accompagnons acheteurs et vendeurs dans les transactions
                les plus exigeantes avec une approche personnalisée et confidentielle.
              </p>
              <div className={styles.heroActions}>
                <Link href="#contact" className={styles.btnPrimary}>
                  Contactez-nous
                </Link>
                <Link href="/catalogue" className={styles.btnGhost}>
                  Voir nos biens →
                </Link>
              </div>
            </div>
          </section>

          {/* ── STATS BAR ── */}
          <div className={styles.statsBar}>
            {stats.map(s => (
                <div key={s.label} className={styles.statItem}>
                  <div className={styles.statNumber}>{s.number}</div>
                  <div className={styles.statLabel}>{s.label}</div>
                </div>
            ))}
          </div>

          {/* ── LISTINGS ── */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>
                Nos biens<br /><em>en vedette</em>
              </h2>
              <Link href="/catalogue" className={styles.sectionLink}>
                Voir tout le catalogue
              </Link>
            </div>

            <div className={styles.listingsGrid}>
              {listings.map(l => (
                  <article key={l.id} className={styles.listingCard}>
                    <div className={styles.listingImgWrap}>
                      <Image
                          src={l.img}
                          alt={l.alt}
                          fill
                          style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div className={styles.listingBody}>
                      <span className={styles.listingBadge}>{l.badge}</span>
                      <div className={styles.listingName}>{l.name}</div>
                      <div className={styles.listingLoc}>{l.location}</div>
                      <div className={styles.listingFooter}>
                        <div className={styles.listingPrice}>{l.price}</div>
                        <div className={styles.listingMeta}>
                          <span>🛏 {l.rooms}</span>
                          <span>{l.extra}</span>
                        </div>
                      </div>
                    </div>
                  </article>
              ))}
            </div>
          </section>

          {/* ── CONTACT ── */}
          <section className={styles.contactSection} id="contact">
            <div className={styles.contactIntro}>
              <h2 className={styles.sectionTitle}>
                Parlons de <em>votre projet</em>
              </h2>
              <p>Notre équipe vous répond sous 24h, en toute confidentialité.</p>
            </div>

            <div className={styles.contactWrap}>
              <ContactForm
                  backgroundImage="/images/hero.jpg"
                  onSubmit={handleContact}
              />
            </div>
          </section>

        </main>

        {/* ── FOOTER ── */}
        <footer className={styles.footer}>
          <p>
            © 2025 Pierre &amp; Associés ·{' '}
            <Link href="/mentions-legales">Mentions légales</Link> ·{' '}
            <Link href="/confidentialite">Politique de confidentialité</Link>
          </p>
        </footer>
      </>
  )
}
