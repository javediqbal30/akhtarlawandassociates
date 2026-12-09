import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seoMeta";

export default function NotFound() {
  return (
    <div className="pt-40 pb-32 bg-brand min-h-[70vh] flex items-center">
      <Seo title={pageSeo.notFound.title} description={pageSeo.notFound.description} path="/404" noindex />
      <div className="max-w-xl mx-auto px-5 text-center">
        <p className="font-mono text-lime text-sm uppercase tracking-[0.3em] mb-4">
          404
        </p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-paper mb-4">
          This page could not be found.
        </h1>
        <p className="text-sage mb-8">
          The page may have moved, or the link might be incorrect. Head back to
          the homepage or browse the services.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 btn-gold px-6 py-3 rounded-full font-mono text-sm font-semibold uppercase tracking-wide"
          >
            <FiArrowLeft /> Back to home
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 border border-paper/25 text-paper px-6 py-3 rounded-full font-mono text-sm uppercase tracking-wide hover:border-lime hover:text-lime transition-colors"
          >
            View services
          </Link>
        </div>
      </div>
    </div>
  );
}
