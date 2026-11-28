import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { ROUTE_META } from '../data/routeMeta';

export function NotFoundPage() {
  return (
    <Layout
      title={ROUTE_META.notFound.title}
      description={ROUTE_META.notFound.description}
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
          to="/"
          aria-label="Return to Home page"
        >
          Return Home
        </Link>
      </div>
    </Layout>
  );
}
