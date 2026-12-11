'use client'

import { useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Menu,
  Package,
  Phone,
  Send,
  Scissors,
  ShoppingBag,
  Sparkles,
  Wrench,
} from 'lucide-react'
import { translations, type Language, type LocaleCopy } from './trade-card-translations'

const contact = {
  phone: '+251911184098',
  whatsapp: '251911184098',
  email: 'Estifanosbiruk@gmail.com',
}

const productIcons = [Wrench, Scissors, ShoppingBag, Package]

function ContactActions({ copy }: { copy: LocaleCopy }) {
  return (
    <div className="contact-actions">
      <a className="action-button action-primary" href={`tel:${contact.phone}`}>
        <Phone size={17} aria-hidden="true" />
        {copy.contact.call}
        <span className="action-hint">+251 911 184 098</span>
      </a>
      <a
        className="action-button"
        href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(copy.contact.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Send size={17} aria-hidden="true" />
        {copy.contact.whatsapp}
        <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
  )
}

function InquiryForm({ copy }: { copy: LocaleCopy }) {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const body = `${copy.form.name}: ${name}\n${copy.form.email}: ${email}\n${copy.form.subject}: ${subject}\n\n${message}`

    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`${copy.form.emailSubject}: ${subject || copy.form.defaultSubject}`)}&body=${encodeURIComponent(body)}`
    setSubmitted(true)
  }

  return (
    <form className="inquiry-form" lang={copy.locale} onSubmit={handleSubmit}>
      <div className="form-row">
        <label>{copy.form.name}<input name="name" autoComplete="name" required maxLength={100} placeholder={copy.form.namePlaceholder} /></label>
        <label>{copy.form.email}<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder={copy.form.emailPlaceholder} /></label>
      </div>
      <label>{copy.form.subject}
        <select name="subject" defaultValue={copy.form.defaultSubject}>
          {copy.form.subjects.map((subject) => <option key={subject}>{subject}</option>)}
        </select>
      </label>
      <label>{copy.form.message}<textarea name="message" required maxLength={3000} rows={4} placeholder={copy.form.messagePlaceholder} /></label>
      <div className="form-submit-row">
        <button type="submit" className="submit-button">{copy.form.submit} <ArrowUpRight size={16} /></button>
        <span className="form-note">{copy.form.note}</span>
      </div>
      {submitted && <p className="form-status" role="status">{copy.form.success} {contact.email}.</p>}
    </form>
  )
}

export function TradeCard() {
  const [language, setLanguage] = useState<Language>('en')
  const copy = translations[language]

  function selectLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage)
    document.documentElement.lang = translations[nextLanguage].locale
  }

  return (
    <main className={`trade-site ${language === 'zh' ? 'language-zh' : ''} ${language === 'am' ? 'language-am' : ''}`} lang={copy.locale}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ImportExportBusiness',
            name: 'ESTIMEX TRADING',
            telephone: contact.phone,
            email: contact.email,
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Sosa Building, 4th floor, Merkato',
              addressLocality: 'Addis Ababa',
              addressCountry: 'ET',
            },
            description: 'Permanent importer of general goods, focused on hair salon appliances, hairdressing tools and salon materials. General import and export.',
          }).replace(/</g, '\\u003c'),
        }}
      />
      <div className="topline">
        <a className="brand" href="#top" aria-label="ESTIMEX TRADING home">
          <span className="brand-mark">E</span>
          <span>ESTIMEX <span className="brand-muted">TRADING</span></span>
        </a>
        <nav className="desktop-nav" aria-label={copy.nav.main}>
          <a href="#about">{copy.nav.about}</a>
          <a href="#trade">{copy.nav.trade}</a>
          <a href="#process">{copy.nav.process}</a>
          <a href="#location">{copy.nav.location}</a>
        </nav>
        <div className="header-actions">
          <div className="language-switch" role="group" aria-label={copy.languageSelector}>
            <button type="button" className={language === 'en' ? 'selected' : ''} lang="en" aria-label={copy.languageNames.en} aria-pressed={language === 'en'} onClick={() => selectLanguage('en')}>EN</button>
            <span aria-hidden="true">/</span>
            <button type="button" className={language === 'zh' ? 'selected' : ''} lang="zh-CN" aria-label={copy.languageNames.zh} aria-pressed={language === 'zh'} onClick={() => selectLanguage('zh')}>中文</button>
            <span aria-hidden="true">/</span>
            <button type="button" className={language === 'am' ? 'selected' : ''} lang="am" aria-label={copy.languageNames.am} aria-pressed={language === 'am'} onClick={() => selectLanguage('am')}>አማ</button>
          </div>
          <a className="header-contact" href="#contact">{copy.nav.contact} <ArrowUpRight size={14} /></a>
          <details className="mobile-menu">
            <summary aria-label={copy.nav.main}><Menu size={20} /><span className="sr-only">{copy.nav.main}</span></summary>
            <nav aria-label={copy.nav.main}>
              <a href="#about">{copy.nav.about}</a>
              <a href="#trade">{copy.nav.trade}</a>
              <a href="#process">{copy.nav.process}</a>
              <a href="#location">{copy.nav.location}</a>
              <a href="#contact">{copy.nav.contact}</a>
            </nav>
          </details>
        </div>
      </div>

      <section className="intro" id="top" aria-labelledby="hero-title">
        <div className="intro-copy">
          <p className="eyebrow font-mono"><span className="eyebrow-dot" /> {copy.hero.eyebrow} <span className="eyebrow-rule" /> {copy.hero.importer}</p>
          <h1 id="hero-title" className="font-serif">{copy.hero.line1}<br /><em>{copy.hero.line2}</em></h1>
          <p className="intro-description">{copy.hero.description}</p>
          <div className="intro-contact"><ContactActions copy={copy} /></div>
          <div className="intro-links">
            <a className="text-link" href="#trade">{copy.hero.tradeLink} <ArrowDown size={15} /></a>
            <span className="intro-separator">·</span>
            <a className="text-link" href="#contact">{copy.hero.contactLink} <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <aside className="intro-side" aria-label={copy.hero.profile}>
          <span className="side-index">{copy.hero.profile} <span>{copy.hero.profileType}</span></span>
          <p>{copy.hero.profileLine1}<br />{copy.hero.profileLine2}</p>
          <div className="side-location"><span className="location-pin" /> {copy.hero.address}</div>
          <a href="#location" className="side-link">{copy.hero.officeLink} <ArrowUpRight size={14} /></a>
        </aside>
      </section>

      <section className="about-section section-wrap" id="about" aria-labelledby="about-heading">
        <div className="about-stamp"><Sparkles size={19} strokeWidth={1.5} /><span>{copy.about.stamp1}<br />{copy.about.stamp2}</span></div>
        <div className="about-copy">
          <span className="section-kicker">{copy.about.eyebrow}</span>
          <h2 id="about-heading">{copy.about.title1}<br /><em>{copy.about.title2}</em>{copy.about.title3}</h2>
          <p>{copy.about.paragraph1}</p>
          <p>{copy.about.paragraph2}</p>
        </div>
        <div className="about-facts">
          {copy.about.facts.map((fact, index) => <div key={fact}><span className="fact-number">0{index + 1}</span><span className="fact-label">{fact}</span></div>)}
        </div>
      </section>

      <section className="contact-band" id="contact" aria-labelledby="contact-heading">
        <div className="contact-band-copy">
          <span className="section-kicker">{copy.contact.eyebrow}</span>
          <h2 id="contact-heading">{copy.contact.title}</h2>
          <p>{copy.contact.description}</p>
        </div>
        <ContactActions copy={copy} />
      </section>

      <section className="trade-section section-wrap" id="trade" aria-labelledby="trade-heading">
        <div className="section-heading">
          <div><span className="section-kicker">{copy.trade.eyebrow}</span><h2 id="trade-heading">{copy.trade.title}</h2></div>
          <p>{copy.trade.description}</p>
        </div>
        <div className="trade-columns">
          <div className="trade-column">
            <div className="column-heading"><span>01</span><h3>{copy.trade.importTitle}</h3><span className="column-count">{copy.trade.importCount}</span></div>
            <div className="product-list">
              {copy.trade.products.map(({ name, detail }, index) => {
                const Icon = productIcons[index]
                return (
                  <article className="product-row" key={name}>
                    <div className="product-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.6} /></div>
                    <div className="product-copy"><span className="product-tag">{copy.trade.importTag}</span><h3>{name}</h3><p>{detail}</p></div>
                    <ArrowUpRight className="product-arrow" size={18} aria-hidden="true" />
                  </article>
                )
              })}
            </div>
            <a href="#contact" className="column-link">{copy.trade.importLink} <ArrowUpRight size={15} /></a>
          </div>
          <div className="trade-column export-column">
            <div className="column-heading"><span>02</span><h3>{copy.trade.exportTitle}</h3><span className="column-count">{copy.trade.exportCount}</span></div>
            <div className="export-panel">
              <div className="export-emblem"><ArrowUpRight size={24} strokeWidth={1.5} /></div>
              <span className="product-tag">{copy.trade.exportTag}</span>
              <h3>{copy.trade.exportHeadline}</h3>
              <p>{copy.trade.exportDescription}</p>
              <a href="#contact" className="column-link">{copy.trade.exportLink} <ArrowUpRight size={15} /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="proof-section" id="trust" aria-labelledby="trust-heading">
        <div className="proof-inner">
          <div className="proof-intro">
            <span className="section-kicker">{copy.trust.eyebrow}</span>
            <h2 id="trust-heading">{copy.trust.title1}<br />{copy.trust.title2}</h2>
            <p>{copy.trust.description}</p>
          </div>
          <div className="proof-list">
            {copy.trust.items.map(({ title, description, tag }) => (
              <div className="proof-row" key={title}><Check size={17} /><div><h3>{title}</h3><p>{description}</p></div><span className="proof-status">{tag}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section section-wrap" id="process" aria-labelledby="process-heading">
        <div className="section-heading">
          <div><span className="section-kicker">{copy.process.eyebrow}</span><h2 id="process-heading">{copy.process.title}</h2></div>
          <p>{copy.process.description}</p>
        </div>
        <div className="process-steps">
          {copy.process.steps.map(({ title, description }, index) => (
            <article key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>
      </section>

      <section className="location-section section-wrap" id="location" aria-labelledby="location-heading">
        <div className="location-heading"><span className="section-kicker">{copy.location.eyebrow}</span><h2 id="location-heading">{copy.location.title1}<br /><em>{copy.location.title2}</em></h2></div>
        <div className="location-details">
          <span className="detail-label">{copy.location.addressLabel}</span>
          <p>{copy.location.addressLine1}<br />{copy.location.addressLine2}<br />{copy.location.addressLine3}</p>
          <span className="detail-label">{copy.location.contactLabel}</span>
          <p><a href={`tel:${contact.phone}`}>+251 911 184 098</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
          <a className="text-link" href="https://www.google.com/maps/search/?api=1&query=Sosa+Building+Merkato+Addis+Ababa" target="_blank" rel="noopener noreferrer">{copy.location.mapLink} <ArrowUpRight size={15} /></a>
        </div>
        <div className="location-note"><span className="location-pin" /><p>{copy.location.note}</p></div>
      </section>

      <section className="inquiry-section section-wrap" aria-labelledby="inquiry-heading">
        <div className="inquiry-intro">
          <span className="section-kicker">{copy.form.eyebrow}</span>
          <h2 id="inquiry-heading">{copy.form.title}</h2>
          <p>{copy.form.description}</p>
          <a className="email-direct" href={`mailto:${contact.email}`}>{contact.email} <ArrowUpRight size={14} /></a>
        </div>
        <InquiryForm copy={copy} />
      </section>

      <footer className="site-footer" id="contact-details">
        <div className="footer-main">
          <div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark">E</span><span>ESTIMEX <span className="brand-muted">TRADING</span></span></a><p>{copy.footer.description}</p></div>
          <div className="footer-block"><span className="detail-label">{copy.footer.contact}</span><p><a href={`tel:${contact.phone}`}>+251 911 184 098</a><br /><a href={`mailto:${contact.email}`}>{contact.email}</a><br /><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer">{copy.contact.whatsapp}</a></p></div>
          <div className="footer-block"><span className="detail-label">{copy.footer.business}</span><p>{copy.footer.businessLines.map((line) => <span key={line}>{line}<br /></span>)}</p></div>
          <div className="footer-block"><span className="detail-label">{copy.footer.location}</span><p>{copy.location.addressLine1}<br />{copy.location.addressLine2}<br />{copy.location.addressLine3}</p></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} ESTIMEX TRADING. {copy.footer.copyright}</span><span className="footer-note">ESTIMEX TRADING · ADDIS ABABA, ETHIOPIA</span><a href="#top">{copy.footer.back} ↑</a></div>
      </footer>
    </main>
  )
}
