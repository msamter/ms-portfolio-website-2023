import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';

export function NotFoundPage() {
  return (
    <Layout
      title="Page Not Found — Micah Samter | UX Portfolio"
      description="The page you requested could not be found on Micah Samter's UX portfolio."
      mainClassName="not-found-main"
    >
      <div className="not-found-inner">
        <p className="about-meta justify-content-center">
          <span>404</span>
          <span aria-hidden="true">&middot;</span>
          <span>Page Not Found</span>
        </p>
        <h1 className="home-heading">Page not found</h1>
        <p className="home-lead not-found-lead">
          The page you are looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          className="btn btn-dark"
          role="button"
          to="/"
          aria-label="Return to Home page"
        >
          Return Home
        </Link>
      </div>
    </Layout>
  );
}
