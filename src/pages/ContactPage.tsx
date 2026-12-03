import { useState, type FormEvent } from 'react';
import { Layout } from '../components/Layout';
import { SITE_EMAIL } from '../data/portfolioData';
import { ROUTE_META } from '../data/routeMeta';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const clearFeedback = () => {
    if (submitted) setSubmitted(false);
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setSubmitted(false);
      setErrorMessage('Please fill out all fields before sending your message.');
      return;
    }

    const body = `From: ${trimmedName} (${trimmedEmail})\n\n${trimmedMessage}`;
    const mailto = `mailto:${SITE_EMAIL}?subject=${encodeURIComponent(
      trimmedSubject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setErrorMessage(null);
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <Layout
      title={ROUTE_META.contact.title}
      description={ROUTE_META.contact.description}
    >
      <section className="contact-section" aria-labelledby="contact-heading">
        <div className="container">
          <div className="contact-card">
            <h1 id="contact-heading" className="section-heading">
              Let&apos;s Connect and Talk UX
            </h1>
            <p className="section-subtitle">
              Have a project in mind or want to discuss UX research and design?
              Send a note below.
            </p>

            <form
              id="contact-form"
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    clearFeedback();
                    setName(e.target.value);
                  }}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    clearFeedback();
                    setEmail(e.target.value);
                  }}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={subject}
                  onChange={(e) => {
                    clearFeedback();
                    setSubject(e.target.value);
                  }}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={message}
                  onChange={(e) => {
                    clearFeedback();
                    setMessage(e.target.value);
                  }}
                  required
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="btn btn-dark"
                  aria-label="Send message to Micah Samter"
                >
                  Send Message
                </button>
              </div>

              {errorMessage && (
                <p id="form-error" className="form-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <p
                id="form-status"
                className={`form-status${submitted ? ' is-visible' : ''}`}
                role="status"
                aria-live="polite"
              >
                Thanks for reaching out! Your email draft is ready, or you can
                email directly at{' '}
                <a
                  href={`mailto:${SITE_EMAIL}`}
                  aria-label={`Email Micah Samter at ${SITE_EMAIL}`}
                >
                  {SITE_EMAIL}
                </a>
                .
              </p>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}
