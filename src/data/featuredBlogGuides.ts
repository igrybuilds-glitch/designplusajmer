// Curated real blog-hub posts for homepage journal + location pages.
//
// Why curated instead of importing BLOG_HUB_POSTS: posts.ts carries the full
// markdown of ~96 articles; importing it into the homepage/location chunks
// would bloat them badly. These entries mirror real posts in
// src/content/blog-hub/posts.ts (slug/title/description/date/category/image
// copied verbatim, verified 2026-12-23). If a post is renamed or removed
// there, update this list too — dead cards here were the 2026-12-23 audit bug.

export interface FeaturedBlogGuide {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  image: string;
}

export const FEATURED_BLOG_GUIDES: FeaturedBlogGuide[] = [
  {
    slug: 'top-10-architects-in-ajmer',
    title: "Top 10 Architects in Ajmer (2026): Who's Actually Worth Hiring",
    description:
      'Best architects in Ajmer (2026): the top 10 architecture firms ranked on design quality, client reviews and project range. See which firm takes #1.',
    date: '2026-09-28',
    category: 'Rankings',
    image: '/images/blog/top-10-architects-in-ajmer.jpg',
  },
  {
    slug: 'guide-to-hiring-architect-in-ajmer',
    title: 'How to Hire an Architect in Ajmer: The Complete 2026 Guide',
    description:
      'Hiring an architect in Ajmer? What to check, what to ask, fee structures, red flags, and how to compare firms fairly before you sign anything.',
    date: '2026-10-11',
    category: 'Guides',
    image: '/images/blog/guide-to-hiring-architect-in-ajmer.jpg',
  },
  {
    slug: 'best-architect-in-ajmer-checklist',
    title: 'Best Architect in Ajmer: The 7-Point Checklist That Actually Matters (2026)',
    description:
      'How to find the best architect in Ajmer: CoA registration, in-house structural engineering, Ajmer soil expertise, written scope, site supervision, transparent fees, verifiable built work.',
    date: '2026-10-05',
    category: 'Guides',
    image: '/images/blog/guide-to-hiring-architect-in-ajmer.jpg',
  },
  {
    slug: 'architect-fees-ajmer-per-sq-ft',
    title: 'Architect Fees in Ajmer Per Sq Ft: The Complete 2026 Rate Guide',
    description:
      'Architect fees in Ajmer explained: per sq ft rates, percentage models, CoA minimums, and what is actually included in your quote.',
    date: '2026-10-11',
    category: 'Guides',
    image: '/images/blog/guide-to-hiring-architect-in-ajmer.jpg',
  },
  {
    slug: 'naksha-approval-process-ajmer',
    title: 'Naksha Approval Process in Ajmer (2026): Documents, Steps & Timeline',
    description:
      'Naksha approval in Ajmer 2026: ADA vs Nagar Nigam, documents checklist, online BPAS steps, fees, timeline and post-approval rules.',
    date: '2026-10-11',
    category: 'Guides',
    image: '/images/blog/guide-to-hiring-architect-in-ajmer.jpg',
  },
  {
    slug: 'structural-engineer-in-ajmer',
    title: 'Structural Engineer in Ajmer: When You Need One, What They Charge & How to Hire Right',
    description:
      'Hiring a structural engineer in Ajmer? Fees per sq ft, drawings they deliver, RCC vs load-bearing, seismic Zone II rules, and credential checks.',
    date: '2026-10-05',
    category: 'Guides',
    image: '/images/blog/commercial-facade-columns.webp',
  },
];
