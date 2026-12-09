import { motion } from 'framer-motion';
import Eyebrow from '../components/Eyebrow';
import ServiceList from '../components/ServiceList';
import { Link } from 'react-router-dom';
import FAQAccordion from '../components/FAQAccordion';
import CTASection from '../components/CTASection';
import Seo from '../components/Seo';
import { pageSeo } from "../data/seoMeta";
import { breadcrumbSchema, faqSchema, itemListSchema } from '../lib/seo';
import services from '../data/services';
import faqs from '../data/faqs';

export default function Services() {
  return (
    <div className="pt-28 bg-brand-top">
      <Seo
        title={pageSeo.services.title}
        description={pageSeo.services.description}
        path="/services"
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          itemListSchema(services),
          faqSchema(faqs),
        ]}
      />
      <section className="relative overflow-hidden py-6 pt-4 md:py-8">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="max-w-4xl mx-auto px-5 md:px-8 relative text-center">
          {/* <Eyebrow dark>Services</Eyebrow> */}
          <h1 className="font-display text-2xl md:text-4xl font-semibold text-paper leading-[1.1]">
            Every filing, registration and
            <span className="text-gold-gradient italic"> notice reply</span> under one roof.
          </h1>
          <p className="mt-3 text-paper/75 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
            From an individual's income tax return to a company's SECP incorporation,
            each service below is prepared and filed personally by Advocate Jawad.
          </p>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] gap-12 lg:gap-16">
          {/* intro stays in view while the index scrolls */}
          <aside className="lg:sticky lg:top-32 self-start">
            <Eyebrow>Service index</Eyebrow>
            <h2 className="font-display text-3xl md:text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
              {services.length} services.
              <br />
              One advocate on every file.
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-stone max-w-sm">
              Pick the matter closest to yours. Each page explains what we
              need from you, what we file, and how long it takes.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 border-b-2 border-forest pb-1 font-semibold text-forest hover:text-forest-light hover:border-forest-light transition-colors"
            >
              Not sure which one? Ask us
            </Link>
          </aside>

          <ServiceList services={services} />
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink mb-4">Frequently asked</h2>
          <p className="text-stone mb-10">Answers grounded in current FBR rules for tax year 2025 to 2026.</p>
          <FAQAccordion />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
