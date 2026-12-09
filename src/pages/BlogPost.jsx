import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiCalendar, FiClock, FiUser } from "react-icons/fi";
import Eyebrow from "../components/Eyebrow";
import CTASection from "../components/CTASection";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seoMeta";
import BlogCard from "../components/blog/BlogCard";
import PortableBody, { headingId } from "../components/blog/PortableBody";
import { articleSchema, breadcrumbSchema } from "../lib/seo";
import { POST_QUERY, blockText, formatDate, imageUrl } from "../lib/sanity";
import useSanityQuery from "../lib/useSanityQuery";

function NotFoundPost() {
  return (
    <div className="pt-40 pb-32 bg-brand min-h-[60vh] flex items-center">
      <Seo title={pageSeo.notFound.title} description={pageSeo.notFound.description} path="/blog" noindex />
      <div className="max-w-2xl mx-auto px-5 text-center">
        <h1 className="font-display text-3xl font-semibold text-paper mb-4">Article not found</h1>
        <p className="text-sage mb-8">This article may have moved or been removed.</p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 btn-gold px-6 py-3 rounded-full font-mono text-sm font-semibold uppercase tracking-wide"
        >
          <FiArrowLeft /> Back to blog
        </Link>
      </div>
    </div>
  );
}

function LoadingPost() {
  return (
    <div className="pt-28 bg-brand-top">
      <div className="max-w-3xl mx-auto px-5 py-10 animate-pulse space-y-4">
        <div className="h-4 w-24 rounded bg-paper/10 mx-auto" />
        <div className="h-10 w-full rounded bg-paper/15" />
        <div className="h-10 w-2/3 rounded bg-paper/15 mx-auto" />
      </div>
      <div className="bg-paper py-16">
        <div className="max-w-3xl mx-auto px-5 animate-pulse space-y-4">
          <div className="aspect-[16/9] rounded-2xl bg-forest/10" />
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-4 rounded bg-forest/10" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const params = useMemo(() => ({ slug }), [slug]);
  const { data: post, loading, error } = useSanityQuery(POST_QUERY, params);

  const toc = useMemo(
    () =>
      (post?.body || [])
        .filter((b) => b._type === "block" && b.style === "h2")
        .map((b) => ({ id: headingId(b), text: blockText(b) })),
    [post],
  );

  if (loading) return <LoadingPost />;
  if (error || !post) return <NotFoundPost />;

  // Sanity requires a 50-55 character SEO title; older posts without one
  // fall back to "Post title | Akhtar Law".
  const seoTitle = post.seo?.metaTitle || `${post.title} | Akhtar Law`;
  const seoDescription = post.seo?.metaDescription || post.excerpt || undefined;
  const shareSource = post.seo?.ogImage?.asset ? post.seo.ogImage : post.mainImage;
  const shareImage = shareSource?.asset
    ? imageUrl(shareSource, { width: 1200, height: 630 })
    : undefined;
  const path = `/blog/${post.slug}`;

  return (
    <div className="pt-28 bg-brand-top">
      <Seo
        title={seoTitle}
        description={seoDescription}
        path={path}
        image={shareImage}
        type="article"
        noindex={Boolean(post.seo?.noIndex)}
        jsonLd={[
          articleSchema({
            title: post.title,
            description: seoDescription,
            slug: post.slug,
            image: shareImage,
            publishedAt: post.publishedAt,
            updatedAt: post._updatedAt,
            author: post.author,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path },
          ]),
        ]}
      />

      {/* HERO */}
      <header className="relative overflow-hidden pt-4 pb-10 md:pb-14">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="max-w-3xl mx-auto px-5 md:px-8 relative text-center">
          <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs uppercase tracking-wide text-paper/60">
            <Link to="/" className="hover:text-lime transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/blog" className="hover:text-lime transition-colors">Blog</Link>
          </nav>
          {post.category && (
            <span className="inline-block rounded-full bg-gold-gradient px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-ink mb-5">
              {post.category}
            </span>
          )}
          <h1 className="font-display text-3xl md:text-5xl font-semibold text-paper leading-[1.1]">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-wide text-sage">
            {post.author && (
              <span className="inline-flex items-center gap-1.5"><FiUser size={12} /> {post.author}</span>
            )}
            <time dateTime={post.publishedAt} className="inline-flex items-center gap-1.5">
              <FiCalendar size={12} /> {formatDate(post.publishedAt)}
            </time>
            {post.readingMinutes > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <FiClock size={12} /> {post.readingMinutes} min read
              </span>
            )}
          </div>
        </div>
      </header>

      <article className="bg-paper pb-20">
        {post.mainImage?.asset && (
          <div className="max-w-5xl mx-auto px-5 md:px-8 -mb-4 pt-0">
            <img
              src={imageUrl(post.mainImage, { width: 1600, height: 900 })}
              alt={post.mainImage.alt || post.title}
              fetchPriority="high"
              className="w-full aspect-[16/9] object-cover rounded-2xl shadow-xl -translate-y-6 md:-translate-y-8"
            />
          </div>
        )}

        <div className="max-w-3xl mx-auto px-5 md:px-8 pt-8">
          {toc.length >= 3 && (
            <nav aria-label="On this page" className="mb-10 rounded-2xl bg-white border border-forest/10 p-6">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-forest mb-3">On this page</p>
              <ol className="space-y-2 list-decimal ml-5 marker:text-forest">
                {toc.map((h) => (
                  <li key={h.id}>
                    <a href={`#${h.id}`} className="text-ink/80 hover:text-forest-light underline-offset-4 hover:underline">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <PortableBody value={post.body} />

          <div className="mt-14 pt-8 border-t border-forest/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-forest font-mono text-sm uppercase tracking-wide hover:text-forest-light"
            >
              <FiArrowLeft /> All articles
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-forest text-paper px-6 py-3 rounded-full font-mono text-sm uppercase tracking-wide hover:bg-forest-dark transition-colors"
            >
              Discuss your case
            </Link>
          </div>
        </div>
      </article>

      {post.related?.length > 0 && (
        <section className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8">
            <Eyebrow>Keep reading</Eyebrow>
            <h2 className="font-display text-3xl font-semibold text-ink mb-10">Related articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {post.related.map((p, i) => (
                <BlogCard key={p._id} post={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </div>
  );
}
