import { Link } from 'react-router-dom';
import { SITE_EMAIL, SOCIAL_LINKS } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-left">
          <Link to="/" aria-label="Micah Samter — Return to Home page">
            <img
              className="footer-logo"
              src="/images/logo2.svg"
              alt=""
              aria-hidden="true"
              width={95}
              height={64}
              loading="lazy"
              decoding="async"
            />
          </Link>
          <div className="footer-meta">
            <p>
              <a
                href={`mailto:${SITE_EMAIL}`}
                aria-label={`Email Micah Samter at ${SITE_EMAIL}`}
              >
                {SITE_EMAIL}
              </a>
            </p>
            <p>Micah Samter &copy; 2023. All Rights Reserved.</p>
          </div>
        </div>

        <ul className="social-list" aria-label="Social Links">
          {SOCIAL_LINKS.map((social) => (
            <li key={social.name}>
              <a
                className="social-link"
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={social.ariaLabel}
                title={social.title}
              >
                <img
                  className="social-icon"
                  src={social.icon}
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
