import type { UxSkill } from '../data/portfolioData';

interface SkillsSectionProps {
  skills: UxSkill[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section className="skills-section" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="skills-heading" className="section-heading">
            My UX Skills
          </h2>
          <p className="section-subtitle">
            Core research, design, and prototyping capabilities across the
            product lifecycle.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <article key={skill.index} className="skill-card">
              <span className="skill-index">{skill.index}</span>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
