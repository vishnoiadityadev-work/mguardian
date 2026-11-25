import React, { useState } from 'react'
import ClientCaptureForm from './ClientCaptureForm.jsx'
import './contact-page.css'

const LOGO_URL =
  'https://theguardiancorp.com/wp-content/uploads/2023/04/tgc-logo.png'

const SITE = 'https://theguardiancorp.com'

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M6 14 14 6M7 6h7v7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ShieldCheck() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 2.4 16 4.7v4.6c0 3.8-2.5 6.7-6 8.3-3.5-1.6-6-4.5-6-8.3V4.7l6-2.3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="m7.4 10 1.7 1.7 3.6-3.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Spark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2.5c.5 5.5 3.5 8.5 9 9-5.5.5-8.5 3.5-9 9-.5-5.5-3.5-8.5-9-9 5.5-.5 8.5-3.5 9-9Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

const EXPERIENCE_POINTS = [
  {
    number: '01',
    title: 'Built around your business',
    copy: 'A walkthrough shaped by your operation, challenges, and growth priorities.',
  },
  {
    number: '02',
    title: 'Practical from day one',
    copy: 'See the workflows, intelligence, and outcomes that matter to your team.',
  },
  {
    number: '03',
    title: 'A clear path forward',
    copy: 'Leave with focused recommendations and a practical next-step plan.',
  },
]

export default function ContactPage() {
  const [logoLoaded, setLogoLoaded] = useState(false)

  return (
    <div className="tgc-site">
      <header className="tgc-header">
        <div className="tgc-header__inner">
          <a
            className={`tgc-brand ${logoLoaded ? 'is-loaded' : ''}`}
            href={SITE}
            aria-label="The Guardian Corp home"
          >
            <span className="tgc-brand__fallback" aria-hidden="true">
              <span className="tgc-brand__mark">G</span>
              <span>
                <strong>The Guardian Corp</strong>
                <small>Concept to reality</small>
              </span>
            </span>
            <img
              src={LOGO_URL}
              alt="The Guardian Corp"
              onLoad={() => setLogoLoaded(true)}
              onError={() => setLogoLoaded(false)}
            />
          </a>

          <div className="tgc-header__actions">
            <span className="tgc-secure-label">
              <ShieldCheck />
              Private &amp; secure
            </span>
            <a className="tgc-site-link" href={SITE}>
              Main website
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </header>

      <main className="tgc-main">
        <section className="tgc-intro" aria-labelledby="demo-page-title">
          <div className="tgc-orbit tgc-orbit--one" aria-hidden="true" />
          <div className="tgc-orbit tgc-orbit--two" aria-hidden="true" />

          <div className="tgc-intro__content">
            <p className="tgc-eyebrow">
              <span><Spark /></span>
              Metamorphosys Demo
            </p>
            <h1 id="demo-page-title">
              See what your business <em>could become.</em>
            </h1>
            <p className="tgc-intro__lead">
              Request a tailored demonstration of Metamorphosys and discover a sharper,
              more connected way to transform your business.
            </p>

            <div className="tgc-experience-list">
              {EXPERIENCE_POINTS.map((point) => (
                <article className="tgc-experience" key={point.number}>
                  <span>{point.number}</span>
                  <div>
                    <h2>{point.title}</h2>
                    <p>{point.copy}</p>
                  </div>
                </article>
              ))}
            </div>

            <p className="tgc-support">
              Have a question?{' '}
              <a href="mailto:contactus@theguardiancorp.com">
                contactus@theguardiancorp.com
              </a>
            </p>
          </div>
        </section>

        <div className="tgc-form-panel">
          <ClientCaptureForm />
        </div>
      </main>

      <footer className="tgc-footer">
        <p>© {new Date().getFullYear()} The Guardian Corp</p>
        <p>Metamorphosys · Your Business, Digitally Twinned.</p>
      </footer>
    </div>
  )
}
