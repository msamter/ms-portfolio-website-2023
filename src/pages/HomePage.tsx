import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { SkillsSection } from '../components/SkillsSection';
import { CASE_STUDIES, HOME_UX_SKILLS } from '../data/portfolioData';

export function HomePage() {
  return (
    <Layout
      title="Micah Samter | UX Portfolio"
      description="Micah Samter — UX Generalist based in Atlanta, Georgia. Designing intuitive, accessible digital experiences grounded in user research."
    >
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="container">
          <div className="home-intro">
            <p className="about-meta">
              <span>UX Generalist</span>
              <span aria-hidden="true">&middot;</span>
              <span>Atlanta, Georgia</span>
            </p>
            <h1 id="home-heading" className="home-heading">
              UX Research &amp; Product Design Portfolio
            </h1>
            <p className="home-lead">
              Designing intuitive, accessible digital experiences grounded in
              user research.
            </p>
          </div>

          <div className="hero-banner-frame">
            <img
              className="hero-banner-image"
              src="/images/hero.jpg"
              alt="Atlanta downtown skyline at sunset (Photo: Anish Patel, CC BY-SA 4.0 via Wikimedia Commons)"
              width={1194}
              height={241}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <SkillsSection skills={HOME_UX_SKILLS} />

      <section className="work-section" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-header">
            <h2 id="work-heading" className="section-heading">
              My Work
            </h2>
            <p className="section-subtitle">
              Selected UX research, mobile app, and responsive web redesign case
              studies.
            </p>
          </div>

          <div className="work-list">
            {CASE_STUDIES.map((study) => (
              <article key={study.id} className="work-row">
                <div className="work-media">
                  <img
                    src={study.heroImage}
                    alt={study.heroAlt}
                    width={study.heroWidth}
                    height={study.heroHeight}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="work-info">
                  <p className="work-kicker">{study.kicker}</p>
                  <h3>{study.homeTitle}</h3>
                  <p>{study.homeDescription}</p>
                  <Link
                    className="btn btn-dark"
                    role="button"
                    to={study.slug}
                    aria-label={study.homeButtonAriaLabel}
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
