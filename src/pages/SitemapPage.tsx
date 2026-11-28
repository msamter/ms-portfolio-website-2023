import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import {
  SITEMAP_PRIMARY_PAGES,
  SITEMAP_RESOURCES,
} from '../data/portfolioData';

export function SitemapPage() {
  return (
    <Layout
      title="Sitemap — Micah Samter | UX Portfolio"
      description="Complete sitemap of Micah Samter's UX portfolio including Home, Work, About, Contact, and all UX case studies."
    >
      <section className="sitemap-section" aria-labelledby="sitemap-heading">
        <div className="container">
          <p className="about-meta">
            <span>Navigation</span>
            <span aria-hidden="true">&middot;</span>
            <span>All Pages</span>
          </p>
          <h1 id="sitemap-heading" className="home-heading">
            Sitemap
          </h1>
          <p className="home-lead">
            Browse all pages and UX case studies across this portfolio.
          </p>

          <div className="sitemap-grid">
            <section
              className="sitemap-group"
              aria-labelledby="main-pages-heading"
            >
              <h2 id="main-pages-heading">Primary Pages</h2>
              <ul className="sitemap-list">
                {SITEMAP_PRIMARY_PAGES.map((entry) => (
                  <li key={entry.to} className="sitemap-item">
                    <Link to={entry.to} aria-label={entry.ariaLabel}>
                      <span className="sitemap-title">{entry.title}</span>
                      <span className="sitemap-desc">{entry.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="sitemap-group"
              aria-labelledby="case-studies-heading"
            >
              <h2 id="case-studies-heading">Case Studies &amp; Resources</h2>
              <ul className="sitemap-list">
                {SITEMAP_RESOURCES.map((entry) => (
                  <li key={entry.to} className="sitemap-item">
                    {entry.isExternalFile ? (
                      <a href={entry.to} aria-label={entry.ariaLabel}>
                        <span className="sitemap-title">{entry.title}</span>
                        <span className="sitemap-desc">
                          {entry.description}
                        </span>
                      </a>
                    ) : (
                      <Link to={entry.to} aria-label={entry.ariaLabel}>
                        <span className="sitemap-title">{entry.title}</span>
                        <span className="sitemap-desc">
                          {entry.description}
                        </span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </section>
    </Layout>
  );
}
