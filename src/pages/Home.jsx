import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiInstagram,
  FiMonitor,
  FiBriefcase,
  FiAward,
  FiUser,
  FiUserCheck,
} from "react-icons/fi";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seoMeta";
import {
  organizationSchema,
  websiteSchema,
} from "../lib/seo";
import Eyebrow from "../components/Eyebrow";
import Seal from "../components/Seal";
import ServiceList from "../components/ServiceList";
import ProcessSteps from "../components/ProcessSteps";
import StatCounter from "../components/StatCounter";
import FAQAccordion from "../components/FAQAccordion";
import CTASection from "../components/CTASection";
import ClientInfoChecklist from "../components/ClientInfoChecklist";
import CalculatorCard from "../components/calculators/CalculatorCard";
import { CALCULATORS_PATH, calculators, calculatorBySlug } from "../data/calculators";
import services from "../data/services";
import hero from "../assets/hero.png";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// Who the firm files for, shown as a scrolling navy bar under the hero
const audience = [
  { label: "Freelancers", icon: FiMonitor },
  { label: "Businessmen", icon: FiBriefcase },
  { label: "Social Media Influencers", icon: FiInstagram },
  { label: "Professionals", icon: FiAward },
  { label: "Solopreneurs", icon: FiUser },
  { label: "Self Employed", icon: FiUserCheck },
];

export default function Home() {
  return (
    <div>
      <Seo
        title={pageSeo.home.title}
        description={pageSeo.home.description}
        path="/"
        jsonLd={[organizationSchema(), websiteSchema()]}
      />
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-end md:items-center bg-ink overflow-hidden pt-28 pb-14 md:pb-16">
        {/* photo fills the entire hero as a background layer */}
        <div className="absolute inset-0">
          <img
            src={hero}
            alt="Advocate Muhammad Jawad Chaudhary at his office desk filing an income tax return on IRIS"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[78%_18%] md:object-right grayscale-[15%]"
          />
          {/* desktop: horizontal gradient, solid on the left (where text sits), fading toward the person on the right */}
          <div
            className="absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(to right, #040B1F 0%, rgba(7,26,80,0.95) 32%, rgba(10,42,120,0.72) 52%, rgba(10,42,120,0.22) 74%, transparent 88%)",
            }}
          />
          {/* mobile: vertical gradient, face stays visible up top, text sits on a dark base at the bottom */}
          <div
            className="absolute inset-0 md:hidden"
            style={{
              background:
                "linear-gradient(to top, #040B1F 0%, #040B1F 22%, rgba(7,26,80,0.85) 44%, rgba(10,42,120,0.4) 66%, rgba(10,42,120,0.1) 84%, transparent 100%)",
            }}
          />
          {/* subtle bottom fade so the image doesn't end on a hard edge */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
        </div>

        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="absolute inset-0 bg-ledger-lines opacity-[0.06] pointer-events-none" />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 -top-10 w-72 h-72 rounded-full bg-forest-light/40 blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 24, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-lime/10 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-5 md:px-8 relative grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center w-full pt-10">
          <div>
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              className="flex items-center gap-2 mb-5 md:mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.25em] text-sage">
                Taking new tax &amp; registration cases
              </span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.1 }}
              className="font-display text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl font-semibold text-paper"
            >
              We defend
              <br />
              what you <span className="text-gold-gradient italic">earn.</span>
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.22 }}
              className="mt-5 md:mt-7 text-paper/75 text-[15px] sm:text-base md:text-lg max-w-lg leading-relaxed"
            >
              Income tax returns, FBR notices, business registration and SECP
              filings, handled directly by Advocate Muhammad Jawad Chaudhary.
              One point of contact, filed on IRIS before your deadline, not
              after your notice.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.34 }}
              className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 btn-gold px-6 py-3.5 sm:px-7 sm:py-4 rounded-full font-mono text-sm font-semibold tracking-wide "
              >
                Book a discovery call
                <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 text-paper border border-paper/25 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full font-mono text-sm tracking-wide hover:border-lime hover:text-lime transition-colors"
              >
                View services
              </Link>
            </motion.div>
            <motion.div
              initial="hidden"
              animate="show"
              variants={fadeUp}
              transition={{ delay: 0.5 }}
              className="mt-8 md:mt-9 flex flex-wrap gap-x-5 gap-y-2.5 sm:gap-x-8 sm:gap-y-3"
            >
              {[
                "Registered Advocate, Bar Council",
                "IRIS & SECP filings",
                "Client data kept confidential",
              ].map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-2 text-paper/70 text-xs font-mono uppercase tracking-wide"
                >
                  <FiCheckCircle className="text-lime shrink-0" size={14} />
                  {t}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* AUDIENCE BAR */}
      <section className="group bg-royal-gradient border-y border-lime/30 overflow-hidden">
        <div className="flex w-max animate-marquee items-center py-4 group-hover:[animation-play-state:paused]">
          {[...audience, ...audience].map((a, i) => (
            <span
              key={i}
              className="flex items-center gap-3 px-8 font-mono text-xs md:text-sm uppercase tracking-[0.2em] text-paper/90 whitespace-nowrap"
            >
              <a.icon className="text-lime shrink-0" size={16} />
              {a.label}
              <span className="ml-8 text-lime/40" aria-hidden="true">
                &#9670;
              </span>
            </span>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-paper py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Eyebrow>What we handle</Eyebrow>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink">
                Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-forest font-mono text-sm uppercase tracking-wide group w-fit"
            >
              See all {services.length} services
              <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
          <ServiceList services={services.slice(0, 6)} compact />
          <div className="mt-12 rounded-[2rem] border border-forest/15 bg-forest/5 p-8 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-forest/80">
              Need the right service for your case?
            </p>
            <h3 className="mt-4 text-2xl md:text-3xl font-semibold text-ink">
              Browse all services and choose the one that fits your deadline.
            </h3>
            <Link
              to="/services"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-8 py-4 text-sm font-semibold text-paper hover:bg-forest-dark transition-colors"
            >
              View full services list
              <FiArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      {/* TAX CALCULATORS */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <Eyebrow>Free tools</Eyebrow>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink">
                Tax calculators for 2026-27
              </h2>
              <p className="mt-4 text-stone leading-relaxed">
                Work out your salary tax, property tax, freelancer tax and more in seconds,
                using the rates from the Finance Act 2026.
              </p>
            </div>
            <Link
              to={CALCULATORS_PATH}
              className="inline-flex items-center gap-2 text-forest font-mono text-sm uppercase tracking-wide group w-fit"
            >
              See all {calculators.length} calculators
              <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "salary-tax-calculator",
              "budget-2026-27-salary-tax-comparison",
              "freelancer-tax-calculator",
              "property-purchase-tax-calculator",
              "capital-gains-tax-property-calculator",
              "filer-vs-non-filer-tax-calculator",
            ].map((slug) => (
              <CalculatorCard key={slug} calc={calculatorBySlug[slug]} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-forest/5 py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="max-w-3xl mb-10 md:mb-12">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-ink leading-tight">
              From first contact to filed, in six clear steps.
            </h2>
            <p className="mt-4 text-stone leading-relaxed max-w-2xl">
              You are involved at every step, so the work is based on your real
              situation, not assumptions.
            </p>
          </div>
          <ProcessSteps />
        </div>
      </section>

      {/* CLIENT INFO CHECKLIST */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-8">
          <ClientInfoChecklist />
        </div>
      </section>

      <CTASection />
    </div>
  );
}
