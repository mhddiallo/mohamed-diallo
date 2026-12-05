import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isLocale, type Locale } from '@/lib/i18n'
import { ABSA_WHATSAPP, absaContent } from './content'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const c = absaContent[locale]
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    // Unlisted page: reachable by link, kept out of search engines
    robots: { index: false, follow: false },
  }
}

function WhatsAppButton({ locale, className }: { locale: Locale; className?: string }) {
  const c = absaContent[locale]
  if (!ABSA_WHATSAPP) {
    return <span className={`absa-btn absa-btn-disabled ${className ?? ''}`}>{c.ctaSoon}</span>
  }
  const href = `https://wa.me/${ABSA_WHATSAPP}?text=${encodeURIComponent(c.whatsappMessage)}`
  return (
    <a className={`absa-btn ${className ?? ''}`} href={href} target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
        <path
          fill="currentColor"
          d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3a2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
        />
      </svg>
      {absaContent[locale].cta}
    </a>
  )
}

export default async function AbsaPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const c = absaContent[locale]

  return (
    <div className="absa">
      <section className="absa-hero">
        <div>
          <p className="absa-kicker">{c.kicker}</p>
          <h1>
            <span className="absa-logo">Absa</span>
            {c.title}
          </h1>
          <p className="absa-lede">{c.lede}</p>
          <div className="absa-actions">
            <WhatsAppButton locale={locale} />
            <a className="absa-link" href="#comment">
              {c.secondary} ↓
            </a>
          </div>
        </div>
        <div className="absa-phone" aria-hidden>
          <div className="absa-chat">
            <p className="absa-bubble absa-in">
              {locale === 'fr'
                ? 'Bonjour 👋 Que voulez-vous faire ?'
                : 'Hello 👋 What would you like to do?'}
            </p>
            <p className="absa-bubble absa-in absa-menu">
              {locale === 'fr'
                ? '1. Créer une tontine\n2. Voir mes tontines\n3. Enregistrer une cotisation'
                : '1. Create a tontine\n2. See my tontines\n3. Record a contribution'}
            </p>
            <p className="absa-bubble absa-out">1</p>
            <p className="absa-bubble absa-in">
              {locale === 'fr'
                ? 'Parfait ! Quel est le montant de la cotisation ?'
                : 'Great! How much is each contribution?'}
            </p>
            <p className="absa-bubble absa-out">10 000 FCFA</p>
          </div>
        </div>
      </section>

      <section className="absa-section" id="comment">
        <h2>{c.stepsTitle}</h2>
        <ol className="absa-steps">
          {c.steps.map((s, i) => (
            <li key={s.title}>
              <span className="absa-step-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="absa-section">
        <h2>{c.typesTitle}</h2>
        <div className="absa-types">
          {c.types.map((t) => (
            <article key={t.name}>
              <h3>{t.name}</h3>
              <p>{t.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="absa-section">
        <h2>{c.featuresTitle}</h2>
        <div className="absa-features">
          {c.features.map((f) => (
            <article key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="absa-pricing">
        <div>
          <h2>{c.pricingTitle}</h2>
          <p className="absa-price">
            {c.price} <span>{c.pricePeriod}</span>
          </p>
          <p>{c.trial}</p>
        </div>
        <div className="absa-final">
          <h2>{c.finalTitle}</h2>
          <p>{c.finalText}</p>
          <WhatsAppButton locale={locale} className="absa-btn-light" />
        </div>
      </section>

      <p className="absa-madeby">{c.madeBy}</p>
    </div>
  )
}
