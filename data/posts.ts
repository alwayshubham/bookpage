// data/posts.ts
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date?: string;
  author?: string;
  category?: "Policy" | "Small Biz" | "Case Studies" | "General";
  featured?: boolean;
  cover?: string; // path in /public/images/
  content?: string; // optional full HTML/markdown/JSX string or pointer to MDX later
};

export const CATEGORIES = ["Policy", "Small Biz", "Case Studies"] as const;

export const POSTS: Post[] = [
  {
    slug: "inside-the-mind",
    title: "Inside the Mind of Douglas Muhlbauer: What Inspired Breaking the Monopoly",
    excerpt:
      "Douglas shares the experiences and turning points that led him to write Breaking the Monopoly — and why healthcare affordability must change.",
    date: "2025-01-15",
    author: "Douglas Muhlbauer",
    category: "General",
    featured: true,
    cover: "/images/blog/inside-the-mind.jpg",
    content: ""
  },
  {
    slug: "why-small-business-owners-should-read",
    title: "Why Every Small Business Owner Should Read Breaking the Monopoly",
    excerpt:
      "Concrete ways small employers can reduce healthcare costs, improve benefits, and protect their teams without breaking the bank.",
    date: "2025-02-02",
    author: "Douglas Muhlbauer",
    category: "Small Biz",
    featured: true,
    cover: "/images/blog/why-small-business.jpg",
    content: ""
  },
  {
    slug: "meet-douglas-muhlbauer-author",
    title: "Meet Douglas Muhlbauer: The Author Bringing Truth and Transparency to Healthcare",
    excerpt:
      "A short profile on Douglas — his background, mission, and the movement behind Breaking the Monopoly.",
    date: "2025-02-20",
    author: "Douglas Muhlbauer",
    category: "General",
    featured: true,
    cover: "/images/blog/meet-douglas.jpg",
    content: ""
  },
  // add more posts here...
];
