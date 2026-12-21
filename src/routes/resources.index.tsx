import { createFileRoute } from '@tanstack/react-router'
import { SubpageShell } from '@/components/site'
import { RESOURCES } from '@/components/resources'

const TITLE = 'Resources | NeuroViu'
const DESCRIPTION =
  'Public research resources from NeuroViu, available for investigators to view, download, and adapt to their own protocols.'

export const Route = createFileRoute('/resources/')({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: 'description', content: DESCRIPTION },
      { property: 'og:title', content: TITLE },
      { property: 'og:description', content: DESCRIPTION },
    ],
    links: [{ rel: 'canonical', href: '/resources' }],
  }),
  component: ResourcesPage,
})

function ResourcesPage() {
  return (
    <SubpageShell current="/resources">
      <section className="panel-sky relative overflow-hidden subpage-section">
        <div className="aura aura-violet drift-slow" style={{ width: 480, height: 480, top: -140, right: -180, opacity: 0.5 }} aria-hidden="true" />
        <div className="shell relative">
          <span className="eyebrow">Resources</span>
          <h1 className="h-section" style={{ marginTop: 18 }}>
            Research <span className="italic-accent">resources</span>
          </h1>
          <p className="lede measure" style={{ marginTop: 20 }}>{DESCRIPTION}</p>

          <ul className="resource-list">
            {RESOURCES.map(r => (
              <li key={r.slug}>
                <article className="card card-lift resource-card">
                  <span className="mono-label" style={{ color: 'var(--indigo-soft)' }}>{r.kind}</span>
                  <h2 className="h-card" style={{ marginTop: 10 }}>
                    <a href={r.slug === "disability-inclusive-clinical-research-accessibility-toolkit" || r.slug === "disability-inclusive-clinical-research-accommodation-planning-form" ? r.pdf.href : `/resources/${r.slug}`} className="resource-card-link">{r.title}</a>
                  </h2>
                  <p className="body-muted" style={{ fontSize: 15.5, marginTop: 12 }}>{r.summary}</p>
                  <div className="resource-card-foot">
                    <span className="mono-label">PDF · {r.pdf.pages} pages · {r.pdf.size}</span>
                    <span className="link-arrow" aria-hidden="true">
                      {r.slug === "disability-inclusive-clinical-research-accessibility-toolkit" || r.slug === "disability-inclusive-clinical-research-accommodation-planning-form" ? "View PDF" : "View resource"}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <section aria-labelledby="pdfua-validation-title" className="card" style={{ marginTop: 32, padding: 'clamp(20px, 4vw, 32px)' }}>
            <h2 id="pdfua-validation-title" className="h-card">PDF accessibility validation</h2>
            <p className="body-muted" style={{ marginTop: 12, maxWidth: 760 }}>
              Both disability-inclusive clinical research PDFs passed automated PDF/UA-1 validation with veraPDF v1.30.2 on December 20, 2026. Each report records 106 passed rules and zero failed rules or checks.
            </p>
            <ul style={{ marginTop: 16, paddingLeft: 22, listStyleType: 'disc', lineHeight: 1.8 }}>
              <li><a href="/resources/validation/accessibility-toolkit-pdfua1.xml" download="accessibility-toolkit-pdfua1.xml" style={{ textDecoration: 'underline' }}>Accessibility Toolkit — validation report (XML)</a> · 44,855 passed checks</li>
              <li><a href="/resources/validation/accommodation-planning-form-pdfua1.xml" download="accommodation-planning-form-pdfua1.xml" style={{ textDecoration: 'underline' }}>Accommodation Planning Form — validation report (XML)</a> · 4,225 passed checks</li>
              <li><a href="/resources/validation/pdfua-input-sha256.txt" download="pdfua-input-sha256.txt" style={{ textDecoration: 'underline' }}>Validated PDF checksums (TXT)</a></li>
              <li><a href="https://github.com/neuroviu/openbrain/actions/runs/50710247803" style={{ textDecoration: 'underline' }}>View the GitHub Actions validation run</a></li>
            </ul>
            <p className="body-muted" style={{ marginTop: 16, maxWidth: 760 }}>
              These reports document automated PDF/UA-1 checks. Complete Section 508 conformance requires additional manual accessibility verification.
            </p>
          </section>
        </div>
      </section>
    </SubpageShell>
  )
}
