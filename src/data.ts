// Centralized dataset for courses and blogs with SEO slugs

export type Course = {
  id: string;
  slug: string;
  title: string;
  category: "design" | "development" | "marketing";
  level: "Beginner" | "Intermediate" | "Advanced";
  price: number;
  image: string;
  description: string;
};

export type Blog = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  author: string;
  date: string;
  content: string;
};

export const DATA: { courses: Course[]; blogs: Blog[] } = {
  courses: [
    {
      id: "c1",
      slug: "modern-ui-animation",
      title: "Modern UI Animation with CSS and JS",
      category: "design",
      level: "Intermediate",
      price: 49,
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop",
      description: "Craft delightful micro-interactions, transitions, and scroll-based animations for modern web apps."
    },
    {
      id: "c2",
      slug: "full-stack-web-development",
      title: "Full-Stack Web Development (Node + React)",
      category: "development",
      level: "Beginner",
      price: 99,
      image: "https://images.unsplash.com/photo-1547658719-da2b51131805?q=80&w=1200&auto=format&fit=crop",
      description: "Build end-to-end applications, REST APIs, and deploy to cloud platforms with best practices."
    },
    {
      id: "c3",
      slug: "growth-marketing-fundamentals",
      title: "Growth Marketing Fundamentals",
      category: "marketing",
      level: "Intermediate",
      price: 59,
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
      description: "Understand funnels, retention, and analytical frameworks to grow products effectively."
    },
    {
      id: "c4",
      slug: "advanced-react-patterns",
      title: "Advanced React Patterns",
      category: "development",
      level: "Advanced",
      price: 129,
      image: "https://images.unsplash.com/photo-1535157415345-c2d0bbfaea0d?q=80&w=1200&auto=format&fit=crop",
      description: "Master hooks, context, performance optimization, and architecture for scalable apps."
    },
    {
      id: "c5",
      slug: "design-systems-and-tokens",
      title: "Design Systems and Tokens",
      category: "design",
      level: "Intermediate",
      price: 79,
      image: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1200&auto=format&fit=crop",
      description: "Build cohesive, accessible, and maintainable design systems that scale."
    },
    {
      id: "c6",
      slug: "product-analytics-ga4-sql",
      title: "Product Analytics with GA4 + SQL",
      category: "marketing",
      level: "Beginner",
      price: 39,
      image: "https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=1200&auto=format&fit=crop",
      description: "Get hands-on with attribution, events, cohorts, and query data for actionable insights."
    }
  ],
  blogs: [
    {
      id: "b1",
      slug: "designing-for-delight-micro-interactions-2025",
      title: "Designing for Delight: Micro-Interactions in 2025",
      excerpt: "Small moments shape big experiences. Here's how to create them well.",
      cover: "https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1200&auto=format&fit=crop",
      author: "Alex Rivera",
      date: "2025-09-10",
      content: `
Micro-interactions are subtle feedback loops that guide users. Focus on clarity first, then add delight.
Use motion to indicate hierarchy, changes of state, and causality. Always test with real users.

Principles:
- Purpose over decoration
- Timing and easing matter
- Motion should reinforce meaning
`
    },
    {
      id: "b2",
      slug: "shipping-fast-without-breaking-things",
      title: "Shipping Fast Without Breaking Things",
      excerpt: "Process, discipline, and pragmatism—not heroics—make velocity sustainable.",
      cover: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop",
      author: "Priya Rao",
      date: "2025-08-20",
      content: `
High velocity comes from small batches, continuous testing, and clear ownership.
Invest in CI, observability, and system boundaries before scaling.
`
    },
    {
      id: "b3",
      slug: "first-full-stack-app-zero-to-one",
      title: "From Zero to One: Your First Full-Stack App",
      excerpt: "Learning is compounding—start small, iterate often, deploy early.",
      cover: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop",
      author: "Chris Kim",
      date: "2025-07-02",
      content: `
Build a simple CRUD app. Add auth later. Don't over-engineer.
Aim for clarity, one feature at a time. Measure and improve.
`
    }
  ]
};

// Attach to window for HTML pages that load compiled JS directly
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).DATA = DATA;