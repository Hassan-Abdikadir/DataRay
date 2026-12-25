export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  summary: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "introducing-dataray-core-architecture",
    title: "Designing DataRay Core: Multi-Organization Architecture",
    category: "Architecture",
    publishedAt: "2026-12-01",
    summary:
      "How we separate independent SaaS products while unifying identity, permissions, and analytics in DataRay Core.",
    content: [
      "DataRay Technologies operates multiple specialized software products—from SomBill ERP and SmartLedger to MaamulHR and SecureScan.",
      "Rather than coupling every application into one monolithic database, DataRay Core establishes clear boundaries for single identity, role-based access control, and organization-level isolation.",
      "Each product can evolve independently while integrating cleanly with shared billing, notifications, and authorized intelligence workflows.",
    ],
  },
  {
    slug: "bilingual-enterprise-ui-english-somali",
    title: "Building Bilingual Enterprise Interfaces in English and Somali",
    category: "Engineering",
    publishedAt: "2026-12-10",
    summary:
      "Practical patterns for designing dark-first, accessible, bilingual Next.js applications without duplicating components.",
    content: [
      "Enterprise software in Somaliland and the wider Horn of Africa serves teams who switch fluidly between English and Somali.",
      "By embedding localization into our component contracts and static content schemas from day one, every product surface stays consistent across both languages.",
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
