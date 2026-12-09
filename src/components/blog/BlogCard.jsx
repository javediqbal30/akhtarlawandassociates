import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiClock } from "react-icons/fi";
import { formatDate, imageUrl } from "../../lib/sanity";

export default function BlogCard({ post, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group h-full"
    >
      <Link
        to={`/blog/${post.slug}`}
        className="flex h-full flex-col overflow-hidden rounded-2xl bg-white border border-forest/10 hover:border-lime hover:shadow-xl hover:shadow-forest/10 transition-all duration-300"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-forest">
          {post.mainImage?.asset ? (
            <img
              src={imageUrl(post.mainImage, { width: 800, height: 500 })}
              alt={post.mainImage.alt || post.title}
              loading="lazy"
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="h-full w-full bg-ledger-lines opacity-30" />
          )}
          {post.category && (
            <span className="absolute left-4 top-4 rounded-full bg-gold-gradient px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-ink">
              {post.category}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.15em] text-stone">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {post.readingMinutes > 0 && (
              <span className="inline-flex items-center gap-1">
                <FiClock size={11} /> {post.readingMinutes} min read
              </span>
            )}
          </div>
          <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-ink group-hover:text-forest-light transition-colors">
            {post.title}
          </h2>
          {post.excerpt && (
            <p className="mt-3 text-sm leading-relaxed text-stone line-clamp-3">{post.excerpt}</p>
          )}
          <span className="mt-auto pt-5 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wide text-forest">
            Read article
            <FiArrowUpRight className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-white border border-forest/10 animate-pulse">
      <div className="aspect-[16/10] bg-forest/10" />
      <div className="p-6 space-y-3">
        <div className="h-3 w-1/3 rounded bg-forest/10" />
        <div className="h-5 w-5/6 rounded bg-forest/15" />
        <div className="h-3 w-full rounded bg-forest/10" />
        <div className="h-3 w-2/3 rounded bg-forest/10" />
      </div>
    </div>
  );
}
