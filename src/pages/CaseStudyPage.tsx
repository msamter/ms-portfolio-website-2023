import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { CASE_STUDIES_BY_ID, type CaseStudy } from '../data/portfolioData';

interface CaseStudyPageProps {
  studyId: CaseStudy['id'];
}

export function CaseStudyPage({ studyId }: CaseStudyPageProps) {
  const study = CASE_STUDIES_BY_ID[studyId];

  return (
    <Layout
      title={study.pageTitle}
      description={study.metaDescription}
      topElement={<ScrollProgressBar />}
    >
      <section className="case-study-hero" aria-labelledby="case-heading">
        <div className="container">
          <Link
            className="back-link"
            to="/work"
            aria-label="Back to Work portfolio page"
          >
            <span aria-hidden="true">&larr;</span> Back to Work
          </Link>

          <div className="case-study-header">
            <p className="about-meta">
              <span>Case Study</span>
              <span aria-hidden="true">&middot;</span>
              <span>{study.kicker}</span>
            </p>
            <h1 id="case-heading" className="home-heading">
              {study.title}
            </h1>
            <p className="case-study-lead">{study.lead}</p>
          </div>

          <div className="case-study-hero-media">
            <img
              src={study.heroImage}
              alt={study.heroAlt}
              width={study.heroWidth}
              height={study.heroHeight}
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <div className="case-study-body">
        <div className="container">
          <div className="case-study-sections">
            <div className="case-overview-grid">
              <article className="case-block" id="problem-statement">
                <h2>Problem Statement</h2>
                <p>{study.problemStatement}</p>
              </article>

              <article className="case-block" id="solution">
                <h2>Solution</h2>
                <p>{study.solution}</p>
              </article>
            </div>

            <section
              className="case-section"
              id="my-role"
              aria-labelledby="role-heading"
            >
              <h2 id="role-heading" className="case-section-heading">
                My Role
              </h2>
              <p className="case-section-prose">{study.myRole}</p>
            </section>

            {study.iterations && study.iterations.length > 0 && (
              <section
                className="case-section"
                id="iterations"
                aria-labelledby="iterations-heading"
              >
                <h2 id="iterations-heading" className="case-section-heading">
                  Prototype Iterations
                </h2>
                <p className="case-section-prose">
                  Progression from early structural wireframes to mid- and
                  high-fidelity mobile interfaces.
                </p>
                <div className="iterations-grid">
                  {study.iterations.map((item) => (
                    <article key={item.index} className="iteration-card">
                      <div className="iteration-media">
                        <img
                          src={item.image}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="iteration-caption">
                        <span className="skill-index">{item.index}</span>
                        <h3>{item.title}</h3>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <section
              className="case-section"
              id="prototype"
              aria-labelledby="prototype-heading"
            >
              <h2 id="prototype-heading" className="case-section-heading">
                High Fidelity Clickable Prototype
              </h2>
              <p className="case-section-prose">{study.prototypeDescription}</p>
              <div className="prototype-embed-frame">
                <iframe
                  key={study.id}
                  title={study.prototypeIframeTitle}
                  src={study.prototypeEmbedUrl}
                  loading="lazy"
                  allow="fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
              <p className="prototype-fallback">
                Having trouble viewing the embed?{' '}
                <a
                  href={study.prototypeDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${study.title} interactive prototype in Figma (opens in a new tab)`}
                >
                  Open prototype in Figma{' '}
                  <span aria-hidden="true">&#8599;</span>
                </a>
              </p>
            </section>

            <section
              className="case-section"
              id="tools-used"
              aria-labelledby="tools-heading"
            >
              <h2 id="tools-heading" className="case-section-heading">
                Tools Used
              </h2>
              <ul className="tools-list">
                {study.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </section>

            <nav className="case-nav-footer" aria-label="Case Study Navigation">
              <Link
                className="btn btn-outline-secondary"
                to={study.prevLink.to}
                aria-label={study.prevLink.ariaLabel}
              >
                {study.prevLink.direction === 'prev' && (
                  <>
                    <span aria-hidden="true">&larr;</span>{' '}
                  </>
                )}
                {study.prevLink.label}
              </Link>

              <Link
                className="btn btn-dark"
                to={study.nextLink.to}
                aria-label={study.nextLink.ariaLabel}
              >
                {study.nextLink.label}
                {study.nextLink.direction === 'next' && (
                  <>
                    {' '}
                    <span aria-hidden="true">&rarr;</span>
                  </>
                )}
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </Layout>
  );
}
