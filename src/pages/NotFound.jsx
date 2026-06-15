import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Explore Lundun Audio's advertising music services, library, and portfolio instead."
        path="/404"
        noindex
      />

      <section className="min-h-[70vh] flex items-center justify-center bg-bg-dark px-6 pt-40 pb-24">
        <div className="text-center max-w-lg">
          <p className="text-7xl md:text-8xl font-semibold tracking-tight text-white mb-4">404</p>
          <h1 className="text-xl md:text-2xl font-medium text-white mb-3">This page hit a silent note.</h1>
          <p className="text-text-muted font-light mb-10">
            The page you’re looking for doesn’t exist or may have moved. Let’s get you back on track.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/"
              className="px-6 py-2.5 rounded-full text-sm font-medium bg-white text-black hover:opacity-90 transition-opacity"
            >
              Back to Home
            </Link>
            <Link
              to="/library"
              className="px-6 py-2.5 rounded-full text-sm font-medium border border-border-subtle text-text-muted hover:text-white hover:border-white/30 transition-all"
            >
              Browse the Library
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
