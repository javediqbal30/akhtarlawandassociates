import { useMemo, useState } from "react";
import { FiFileText } from "react-icons/fi";
import Eyebrow from "../components/Eyebrow";
import CTASection from "../components/CTASection";
import Seo from "../components/Seo";
import { pageSeo } from "../data/seoMeta";
import BlogCard, { BlogCardSkeleton } from "../components/blog/BlogCard";
import { blogSchema, breadcrumbSchema } from "../lib/seo";
import { POSTS_QUERY } from "../lib/sanity";
import useSanityQuery from "../lib/useSanityQuery";

const PAGE_SIZE = 9;

export default function Blog() {
  const { data: posts, loading, error } = useSanityQuery(POSTS_QUERY);
  const [category, setCategory] = useState("All");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const categories = useMemo(() => {
    const set = new Set((posts || []).map((p) => p.category).filter(Boolean));
    return ["All", ...set];
  }, [posts]);

  const filtered = useMemo(
    () => (posts || []).filter((p) => category === "All" || p.category === category),
    [posts, category],
  );

  return (
    <div className="pt-28 bg-brand-top">
      <Seo
        title={pageSeo.blog.title}
        description={pageSeo.blog.description}
        path="/blog"
        jsonLd={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
          ...(posts?.length ? [blogSchema(posts)] : []),
        ]}
      />

      <section className="relative overflow-hidden py-6 pt-4 md:py-10">
        <div className="absolute inset-0 bg-noise pointer-events-none" />
        <div className="max-w-4xl mx-auto px-5 md:px-8 relative text-center">
          <h1 className="font-display text-3xl md:text-5xl font-semibold text-paper leading-[1.1]">
            Legal &amp; tax guides,
            <span className="text-gold-gradient italic"> written plainly.</span>
          </h1>
          <p className="mt-4 text-paper/75 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
            Articles on FBR notices, tax filing, company registration and
            compliance in Pakistan, from the desk of Advocate Muhammad Jawad
            Chaudhary.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <Eyebrow>Latest articles</Eyebrow>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
                From the blog
              </h2>
            </div>
            {categories.length > 2 && (
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
                {categories.map((c) => (
                  <button
                    key={c}
                    role="tab"
                    aria-selected={category === c}
                    onClick={() => {
                      setCategory(c);
                      setVisible(PAGE_SIZE);
                    }}
                    className={`rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wide transition-colors ${
                      category === c
                        ? "bg-forest text-lime"
                        : "bg-white border border-forest/15 text-forest hover:border-forest"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </div>

          {loading && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {Array.from({ length: 3 }).map((_, i) => (
                <BlogCardSkeleton key={i} />
              ))}
            </div>
          )}

          {error && (
            <p className="rounded-2xl bg-white border border-forest/10 p-8 text-center text-stone">
              The articles could not be loaded right now. Please refresh the page.
            </p>
          )}

          {!loading && !error && filtered.length === 0 && (
            <div className="rounded-2xl bg-white border border-dashed border-forest/20 p-12 text-center">
              <FiFileText className="mx-auto text-forest" size={28} />
              <p className="mt-4 text-stone">New articles are on the way. Check back soon.</p>
            </div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {filtered.slice(0, visible).map((post, i) => (
                  <BlogCard key={post._id} post={post} index={i} />
                ))}
              </div>
              {visible < filtered.length && (
                <div className="mt-12 text-center">
                  <button
                    onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    className="inline-flex items-center gap-2 bg-forest text-paper px-6 py-3 rounded-full font-mono text-sm uppercase tracking-wide hover:bg-forest-dark transition-colors"
                  >
                    Load more articles
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
