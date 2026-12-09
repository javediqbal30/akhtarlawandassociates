import { motion } from "framer-motion";
import { FiPlay, FiInstagram, FiArrowUpRight, FiPlus } from "react-icons/fi";
import Eyebrow from "../components/Eyebrow";
import CTASection from "../components/CTASection";
import InstagramEmbed from "../components/InstagramEmbed";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seoMeta";
import { breadcrumbSchema } from "../lib/seo";
import insights from "../data/insights";
import reels from "../data/reels";

const REEL_SLOTS = 3;

function AddReelSlot({ index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative aspect-[9/16] max-w-[340px] mx-auto w-full rounded-2xl bg-ink/95 border border-dashed border-forest/25 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-ledger-lines opacity-[0.08]" />
      <div className="w-12 h-12 rounded-full bg-lime/15 flex items-center justify-center text-lime group-hover:scale-110 transition-transform">
        <FiPlus size={18} />
      </div>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-sage px-6 text-center">
        Next reel goes here
        <br />add its link in reels.js
      </p>
    </motion.div>
  );
}

function PostSlot({ index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="aspect-square rounded-2xl bg-forest/6 border border-forest/12 flex flex-col items-center justify-center gap-2"
    >
      <FiInstagram className="text-forest" size={22} />
      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-stone">
        Post slot {index + 1}
      </p>
    </motion.div>
  );
}

export default function Insights() {
  return (
  <div className="pt-28 bg-brand-top">
      <Seo
        title={pageSeo.insights.title}
        description={pageSeo.insights.description}
        path="/insights"
        jsonLd={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />
      <section className="relative overflow-hidden py-6 pt-4 md:py-8">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="max-w-4xl mx-auto px-5 md:px-8 relative text-center">
          {/* <Eyebrow dark>Insights</Eyebrow> */}
          <h1 className="font-display text-2xl md:text-4xl font-semibold text-paper leading-[1.1]">
            Tax &amp; compliance, explained
            <span className="text-gold-gradient italic"> in plain terms.</span>
          </h1>
          <p className="mt-3 text-paper/75 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
            Short reads, reels and posts on FBR deadlines, notices and
            registration, updated as tax rules change.
          </p>
        </div>
      </section>

      {/* ARTICLES */}
      {/* <section className="bg-paper py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Eyebrow>Reads</Eyebrow>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-12">
            From the desk
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {insights.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group p-8 rounded-2xl bg-white border border-forest/8 hover:border-lime/50 transition-colors duration-400"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-forest">
                  {post.tag}
                </span>
                <h3 className="font-display text-xl md:text-2xl font-semibold text-ink mt-3 mb-3 leading-snug">
                  {post.title}
                </h3>
                <p className="text-stone text-sm leading-relaxed">
                  {post.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-forest font-mono text-xs uppercase tracking-wide">
                  Read more{" "}
                  <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section> */}

      {/* VIDEO SLOTS */}
      <section className="bg-white py-24 md:py-28">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <Eyebrow>Watch</Eyebrow>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              Reels &amp; explainers
            </h2>
            {/* <p className="text-stone text-sm max-w-sm">
              Space reserved for short video content, drop in embed codes or
              upload clips here as they're recorded.
            </p> */}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {reels.slice(0, REEL_SLOTS).map((url, i) => (
              <motion.div
                key={url}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <InstagramEmbed url={url} />
              </motion.div>
            ))}
            {Array.from({ length: Math.max(0, REEL_SLOTS - reels.length) }).map(
              (_, i) => (
                <AddReelSlot key={`empty-${i}`} index={reels.length + i} />
              ),
            )}
          </div>
        </div>
      </section>

      {/* SOCIAL POSTS */}
      {/* <section className="bg-paper py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <Eyebrow>Follow along</Eyebrow>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
                Latest posts
              </h2>
            </div>
            <a
              href="https://instagram.com/akht_arlaw"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-forest font-mono text-sm uppercase tracking-wide group w-fit"
            >
              <FiInstagram /> @akht_arlaw
              <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <PostSlot key={i} index={i} />
            ))}
          </div>
        </div>
      </section> */}

      <CTASection />
    </div>
  );
}
