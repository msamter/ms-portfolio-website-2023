import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { SkillsSection } from '../components/SkillsSection';
import { ABOUT_UX_SKILLS } from '../data/portfolioData';

export function AboutPage() {
  return (
    <Layout
      title="About — Micah Samter | UX Portfolio"
      description="About Micah Samter, UX Generalist in Atlanta, Georgia focused on user research, accessibility, and user-centered design."
    >
      <section className="about-hero" aria-labelledby="about-heading">
        <div className="container">
          <div className="about-grid">
            <figure className="portrait-figure">
              <div className="portrait-frame">
                <img
                  className="portrait-image"
                  src="/images/micah.jpg"
                  alt="Headshot portrait of UX designer Micah Samter"
                  width={371}
                  height={384}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </figure>

            <div className="about-content">
              <p className="about-meta">
                <span>UX Generalist</span>
                <span aria-hidden="true">&middot;</span>
                <span>Atlanta, Georgia</span>
              </p>
              <h1 id="about-heading" className="about-heading">
                Hi, I&apos;m Micah.
              </h1>

              <div className="about-prose">
                <p>
                  My passion for UX design lies in creating meaningful and
                  delightful experiences for users. I believe that design should
                  be intuitive and accessible, and that it should solve real
                  problems for people. My interest in UX research stems from the
                  understanding that a deep knowledge of user needs and
                  behaviors is essential to achieving this goal.
                </p>
                <p>
                  I enjoy solving real-world problems that have a positive
                  impact on people&apos;s lives. What sets me apart is my
                  ability to think creatively and empathetically, using research
                  and data-driven insights to inform my design decisions. I am
                  always looking for ways to push the boundaries of what&apos;s
                  possible and find innovative solutions to complex challenges.
                </p>
                <p>
                  My ideal client shares a passion for design and values
                  collaboration, open communication, and a user-centered
                  approach. I&apos;m open to working with clients from all over
                  the world, and I believe that diverse perspectives and
                  experiences lead to truly exceptional design solutions. With
                  several years of experience in UX research and design, I bring
                  a wealth of knowledge and skills to every project and remain
                  committed to delivering outstanding results.
                </p>
              </div>

              <div className="about-actions">
                <Link
                  className="btn btn-dark"
                  role="button"
                  to="/work"
                  aria-label="Explore UX design projects"
                >
                  Explore Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SkillsSection skills={ABOUT_UX_SKILLS} />
    </Layout>
  );
}
