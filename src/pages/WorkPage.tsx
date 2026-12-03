import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { CASE_STUDIES } from '../data/portfolioData';
import { ROUTE_META } from '../data/routeMeta';

export function WorkPage() {
  return (
    <Layout
      title={ROUTE_META.work.title}
      description={ROUTE_META.work.description}
    >
      <section className="work-page-hero" aria-labelledby="work-page-heading">
        <div className="container">
          <p className="about-meta">
            <span>UX Portfolio</span>
            <span aria-hidden="true">&middot;</span>
            <span>Selected Case Studies</span>
          </p>
          <h1 id="work-page-heading" className="home-heading">
            My Work
          </h1>
          <p className="home-lead">
            End-to-end UX research, mobile app design, and responsive web
            redesign projects.
          </p>
        </div>
      </section>

      <section className="work-page-section" aria-label="Case Studies">
        <div className="container">
          <div className="work-cards-grid">
            {CASE_STUDIES.map((study, index) => (
              <article key={study.id} className="work-card">
                <div className="work-card-media">
                  <img
                    src={study.heroImage}
                    alt={study.heroAlt}
                    width={study.heroWidth}
                    height={study.heroHeight}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    loading={index === 0 ? undefined : 'lazy'}
                    decoding="async"
                  />
                </div>
                <div className="work-card-body">
                  <p className="work-kicker">{study.kicker}</p>
                  <h2>{study.title}</h2>
                  <p className="work-card-desc">{study.workDescription}</p>
                </div>
                <div className="work-card-footer">
                  <Link
                    to={study.slug}
                    className="btn btn-dark"
                    aria-label={study.workButtonAriaLabel}
                  >
                    View Project
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
