import { motion } from "framer-motion";
import { FiTarget, FiShield, FiUser, FiBookOpen } from "react-icons/fi";
import Eyebrow from "../components/Eyebrow";
import CTASection from "../components/CTASection";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seoMeta";
import { breadcrumbSchema } from "../lib/seo";
import founder from "../assets/founder.jpeg";

const values = [
  {
    icon: FiUser,
    title: "Direct access",
    text: "You speak to Advocate Jawad himself, on the discovery call, during preparation, and if a notice ever needs defending.",
  },
  {
    icon: FiTarget,
    title: "Plain language",
    text: "No jargon dumped on you. Every notice, section number and deadline is explained in terms you can act on.",
  },
  {
    icon: FiShield,
    title: "Filed, not just drafted",
    text: "A return or reply is only useful once it is actually submitted on IRIS or SECP within the window that applies to you.",
  },
  {
    icon: FiBookOpen,
    title: "Built on real cases",
    text: "Every service on this site reflects work already done for individuals, freelancers and businesses filing in Pakistan.",
  },
];

export default function About() {
  return (
     <div className="pt-20 bg-brand-top">
      <Seo
        title={pageSeo.about.title}
        description={pageSeo.about.description}
        path="/about"
        jsonLd={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <section className="relative overflow-hidden py-20 pt-30 md:py-28">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="max-w-7xl mx-auto px-5 md:px-8 relative grid md:grid-cols-[1fr_0.9fr] gap-14 items-center">
          <div className="max-w-xl">
            <Eyebrow dark>About the firm</Eyebrow>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-paper leading-[1.02] tracking-[-0.02em]">
              A focused practice built around direct counsel, clear advice, and timely filing.
            </h1>
            <p className="mt-7 text-paper/75 leading-relaxed text-base md:text-lg max-w-xl">
              Akhtar Law &amp; Associates supports individuals, freelancers, and businesses across Lahore, Islamabad, and Bahawalpur with practical guidance on income tax returns, FBR notices, business registration, and SECP compliance.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-lime/25 bg-paper/10 px-4 py-2 text-sm text-paper/80">
                Direct access
              </span>
              <span className="rounded-full border border-lime/25 bg-paper/10 px-4 py-2 text-sm text-paper/80">
                IRIS &amp; SECP filing support
              </span>
              <span className="rounded-full border border-lime/25 bg-paper/10 px-4 py-2 text-sm text-paper/80">
                Notice response guidance
              </span>
            </div>
            <p className="mt-4 rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-paper/80 max-w-xl">
              Your details are kept strictly confidential and only used to complete your filing.
              We never share them with third parties or family members.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[2rem] border border-lime/20" />
            <img
              src={founder}
              alt="Advocate Muhammad Jawad Chaudhary"
              loading="lazy"
              decoding="async"
              className="w-full rounded-[1.5rem] object-cover shadow-2xl shadow-black/40"
            />
          </motion.div>
        </div>
      </section>

      {/* FOUNDER STORY */}
      <section className="bg-paper py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <Eyebrow>The founder</Eyebrow>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-8">
            Muhammad Jawad Chaudhary, Advocate &amp; Taxation Lawyer
          </h2>
          <div className="space-y-6 text-stone leading-relaxed text-base md:text-lg">
            <p>
              Muhammad Jawad Chaudhary is a registered Advocate with the Bar
              Council, holding an LLB from the Islamia University of Bahawalpur
              (IUB). He founded Akhtar Law &amp; Associates to focus on the tax
              and corporate work that individuals and small businesses in
              Pakistan actually need most: income tax returns, FBR notice
              responses, and the registrations that keep a business compliant
              from day one.
            </p>
            <p>
              Since setting up the firm, he has handled income tax filing and
              FBR-related work for businessmen, freelancers, social media
              professionals and self-employed clients remotely. This is the kind
              of hands-on tax practice built one filed return and one answered
              notice at a time, rather than one built on volume.
            </p>
            <p>
              The firm's name, ALA (Akhtar Law &amp; Associates), and its
              tagline, <em>"We Defend What You Earn,"</em> reflect what the work
              is actually about: protecting income that has already been earned,
              from penalties, missed deadlines and unanswered notices that are
              entirely avoidable.
            </p>
          </div>
        </div>
      </section>

      {/* CREDENTIALS STRIP */}
      <section className="bg-forest py-14">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-wrap items-center justify-center gap-x-14 gap-y-6 font-mono text-paper/90 text-sm uppercase tracking-wide">
          <span>LLB, Islamia University Bahawalpur</span>
          <span className="text-lime">&#9670;</span>
          <span>Registered Advocate, Bar Council</span>
          <span className="text-lime">&#9670;</span>
          <span>Based in Lahore, Islamabad, Bahawalpur, Pakistan</span>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
