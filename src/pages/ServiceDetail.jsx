import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowUpRight, FiCheckCircle, FiStar } from 'react-icons/fi';
import Eyebrow from '../components/Eyebrow';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';
import Seo from '../components/Seo';
import { pageSeo, serviceSeo } from '../data/seoMeta';
import { breadcrumbSchema, faqSchema, serviceSchema } from '../lib/seo';
import services from '../data/services';
import serviceDetails from '../data/serviceDetails';

export default function ServiceDetail() {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);
  const detail = serviceDetails[id];

  if (!service || !detail) {
    return (
      <div className="pt-40 pb-32 bg-brand min-h-[60vh] flex items-center">
        <Seo title={pageSeo.notFound.title} description={pageSeo.notFound.description} path="/services" noindex />
        <div className="max-w-2xl mx-auto px-5 text-center">
          <h1 className="font-display text-3xl font-semibold text-paper mb-4">Service not found</h1>
          <p className="text-sage mb-8">The service you're looking for doesn't exist or may have moved.</p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 btn-gold px-6 py-3 rounded-full font-mono text-sm font-semibold uppercase tracking-wide"
          >
            <FiArrowLeft /> Back to services
          </Link>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="pt-28 bg-brand-top">
      <Seo
        title={serviceSeo[service.id]?.title || service.title}
        description={serviceSeo[service.id]?.description || service.short}
        path={`/services/${service.id}`}
        jsonLd={[
          serviceSchema(service),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: service.title, path: `/services/${service.id}` },
          ]),
          faqSchema(detail.faqs),
        ]}
      />
      {/* HERO */}
      <section className="relative overflow-hidden py-6 pt-4 md:py-8">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="max-w-4xl mx-auto px-5 md:px-8 relative text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-paper/60 hover:text-lime font-mono text-xs uppercase tracking-wide mb-8 transition-colors"
          >
            <FiArrowLeft size={14} /> All services
          </Link>

          <div className="w-14 h-14 rounded-xl bg-lime/10 flex items-center justify-center text-lime mx-auto mb-6">
            <Icon size={26} />
          </div>

          {service.popular && (
            <span className="inline-flex items-center gap-1.5 bg-gold-gradient text-ink text-[10px] font-mono font-semibold uppercase tracking-wide px-3 py-1.5 rounded-full mb-5">
              <FiStar size={10} />
              Most Availed
            </span>
          )}

          <h1 className="font-display text-4xl md:text-6xl font-semibold text-paper leading-[1.05]">
            {service.title}
          </h1>
          <p className="mt-6 text-paper/75 max-w-xl mx-auto leading-relaxed">
            {service.short}
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="bg-paper py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[1fr_360px] gap-8 items-start">
          {/* LEFT: content card */}
          <div className="bg-white rounded-2xl p-7 md:p-10">
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-4">
              Why this matters
            </h2>
            <p className="text-stone leading-relaxed">{detail.intro}</p>
            {service.subcategories && (
              <div className="mt-6 rounded-3xl border border-forest/15 bg-forest/5 p-5">
                <p className="text-sm font-semibold text-forest uppercase tracking-[0.25em] mb-3">
                  Includes
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.subcategories.map((item) => (
                    <span key={item} className="rounded-full border border-forest/20 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-forest">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <h3 className="font-display text-xl md:text-2xl font-semibold text-ink mt-12 mb-6">
              What you get
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {detail.benefits.map((b) => (
                <div key={b.title} className="flex gap-3">
                  <FiCheckCircle className="text-forest mt-1 shrink-0" size={18} />
                  <div>
                    <p className="font-display text-sm font-semibold text-ink">{b.title}</p>
                    <p className="text-stone text-sm leading-relaxed mt-1">{b.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="font-display text-xl md:text-2xl font-semibold text-ink mt-12 mb-6">
              Our process
            </h3>
            <div className="space-y-6">
              {detail.process.map((step, i) => (
                <div key={step.title} className="flex gap-4">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-forest/8 text-forest font-mono text-sm font-semibold flex items-center justify-center">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-ink">{step.title}</p>
                    <p className="text-stone text-sm leading-relaxed mt-1">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-forest rounded-2xl p-7 md:p-8 lg:sticky lg:top-28"
          >
            <h3 className="font-display text-lg font-semibold text-paper mb-6">
              Required Documents
            </h3>
            <ul className="space-y-4 mb-8">
              {detail.documents.map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-paper/85 text-sm leading-relaxed">
                  <FiCheckCircle className="text-lime mt-0.5 shrink-0" size={16} />
                  {doc}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              state={{ service: service.title }}
              className="group w-full inline-flex items-center justify-center gap-2 btn-gold px-6 py-3.5 rounded-full font-mono text-sm font-semibold tracking-wide "
            >
              Book Consultation
              <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink mb-4">Frequently asked</h2>
          <p className="text-stone mb-10">Answers specific to {service.title.toLowerCase()}.</p>
          <FAQAccordion items={detail.faqs} />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
