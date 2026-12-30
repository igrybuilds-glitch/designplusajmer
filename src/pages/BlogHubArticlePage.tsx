import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { getBlogHubPost, getRelatedBlogHubPosts } from '../content/blog-hub/posts';
import { MarkdownRenderer } from '../components/blog-hub/MarkdownRenderer';
import { Reveal, ReadingProgress } from '../components/blog-hub/Reveal';
import '../components/blog-hub/blog-hub.css';

const SITE_URL = 'https://www.designplusajmer.co.in';

function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${months[m - 1]} ${d}, ${y}`;
}

function splitSections(markdown: string): string[] {
  const parts = markdown.split(/(?=^## )/m);
  return parts.map((p) => p.trim()).filter(Boolean);
}

export default function BlogHubArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogHubPost(slug) : undefined;
  const related = useMemo(() => (post ? getRelatedBlogHubPosts(post.slug, 3) : []), [post]);
  const sections = useMemo(() => (post ? splitSections(post.content) : []), [post]);

  if (!post) {
    return (
      <div className="blog-hub-page min-h-screen bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 flex items-center justify-center px-5">
        <div className="text-center">
          <h1 className="text-3xl font-black mb-4">Article not found</h1>
          <p className="text-stone-600 dark:text-stone-400 mb-6">The article you're looking for doesn't exist.</p>
          <Link to="/blog" className="inline-flex items-center gap-2 font-semibold text-amber-700 dark:text-amber-300">
            <span aria-hidden="true">←</span> Back to blog
          </Link>
        </div>
      </div>
    );
  }

  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    ...(post.image ? { image: `${SITE_URL}${post.image}` } : {}),
    author: { '@type': 'Organization', name: 'Design Plus', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Design Plus', url: SITE_URL },
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
  };

  // Optional FAQPage schema — emitted ONLY when the post carries faqs that
  // are also rendered visibly in its markdown content (same Q&A text).
  const faqSchema = post.faqs && post.faqs.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  } : null;

  const waLink = `https://wa.me/919461465610?text=${encodeURIComponent(`Hello Design Plus, I read your blog "${post.title}" and want a free architect consultation in Ajmer/Jaipur. Please share details.`)}`;
  const callLink = 'tel:+919461465610';

  return (
    <div className="blog-hub-page min-h-screen bg-white dark:bg-stone-950 text-stone-900 dark:text-stone-100 pb-24">
      <SEOHead
        title={`${post.seoTitle || post.title} | Design Plus`}
        description={post.description}
        canonical={canonical}
        image={post.image ? `${SITE_URL}${post.image}` : undefined}
        type="article"
        schema={faqSchema ? [articleSchema, faqSchema] : articleSchema}
      />
      <ReadingProgress />

      <article className="pt-28 md:pt-36 pb-16 px-5 md:px-10">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700 dark:text-amber-300 mb-8 py-2 -my-2 px-1 -mx-1 hover:gap-3 transition-all">
              <span aria-hidden="true">←</span> All articles
            </Link>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] bg-amber-500/15 text-amber-800 dark:text-amber-300 px-3 py-1.5 rounded-full">{post.category}</span>
              <span className="text-sm text-stone-500 dark:text-stone-400">{formatDate(post.date)}</span>
              {post.updated && (
                <span className="text-sm text-stone-500 dark:text-stone-400">· Last updated: {formatDate(post.updated)}</span>
              )}
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight mb-6">{post.title}</h1>
            <p className="text-lg text-stone-600 dark:text-stone-400 leading-relaxed mb-8">{post.description}</p>
            {post.image && (
              <div className="mb-10 rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-md aspect-16/10">
                {/* width/height encode the DISPLAYED 16:10 ratio (the
                    wrapper's aspect class) so the browser reserves exactly
                    the box the image will occupy, from the attributes
                    alone, before any CSS arrives (CLS defence).
                    fetchPriority lifts the hero (the article's LCP
                    element) ahead of below-fold assets. */}
                <img
                  src={post.image}
                  alt={post.title}
                  width={1920}
                  height={1200}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </Reveal>

          <div className="border-t border-stone-200 dark:border-stone-800 pt-2">
            {sections.map((section, idx) => (
              <Reveal key={idx} delay={0}>
                <MarkdownRenderer markdown={section} />
              </Reveal>
            ))}
          </div>

          <Reveal className="bh-cta mt-14">
            <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-500/10 via-stone-50 to-stone-100 dark:from-amber-500/10 dark:via-stone-900 dark:to-stone-900/60 p-8 md:p-10 text-center">
              <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-3">Planning a project in Ajmer?</h2>
              <p className="text-stone-600 dark:text-stone-400 leading-relaxed mb-7 max-w-xl mx-auto">
                Get a free site consultation with our architects — honest scope, transparent pricing, no obligation.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Book free site consultation on WhatsApp"
                  className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-8 py-3.5 rounded-full transition-colors shadow-lg shadow-amber-500/25"
                >
                  Book Free Site Consultation
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat with Design Plus on WhatsApp"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1fb857] text-white font-bold px-8 py-3.5 rounded-full transition-colors shadow-lg shadow-[#25D366]/25"
                >
                  WhatsApp Us
                </a>
                <a
                  href={callLink}
                  aria-label="Call Design Plus"
                  className="inline-flex items-center gap-2 border-2 border-amber-500 text-amber-800 dark:text-amber-300 hover:bg-amber-500/10 font-bold px-8 py-3.5 rounded-full transition-colors"
                >
                  Call Now
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </article>

      {related.length > 0 && (
        <section className="px-5 md:px-10 pb-24">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-8">Keep reading</h2>
            </Reveal>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((r, idx) => (
                <Reveal key={r.slug} delay={idx * 90} className="h-full">
                  <Link
                    to={`/blog/${r.slug}`}
                    className="bh-card group flex flex-col h-full rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900/50 overflow-hidden"
                  >
                    <div className="p-5 flex flex-col flex-1">
                      <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400 mb-2">{r.category}</div>
                      <h3 className="font-bold leading-snug mb-2 group-hover:text-amber-700 dark:group-hover:text-amber-300 transition-colors">{r.title}</h3>
                      <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-2">{r.description}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="fixed bottom-0 inset-x-0 z-40 bg-stone-950/95 backdrop-blur border-t border-amber-500/40" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Design Plus on WhatsApp"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1fb857] text-white font-bold px-6 py-3.5 rounded-full transition-colors shadow-lg shadow-[#25D366]/25"
          >
            WhatsApp Us
          </a>
          <a
            href={callLink}
            aria-label="Call Design Plus"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold px-6 py-3.5 rounded-full transition-colors shadow-lg shadow-amber-500/25"
          >
            Call Now
          </a>
        </div>
      </div>
    </div>
  );
}
