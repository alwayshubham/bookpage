// app/blog/page.tsx
import Link from "next/link";
import Image from "next/image";
import { POSTS, CATEGORIES } from "../../data/posts";

export const metadata = {
  title: "Healthcare Reform Blog",
  description: "Insights, updates, and expert advice on healthcare reform from Douglas Muhlbauer."
};

export default function BlogPage() {
  const featured = POSTS.filter((p) => p.featured).slice(0, 3);
  const others = POSTS.filter((p) => !p.featured);

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <header className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold">
          Healthcare Reform Blog: Insights, Updates & Expert Advice
        </h1>
        <p className="mt-3 text-slate-600">
          Welcome to the Breaking the Monopoly blog — your trusted resource for understanding healthcare reform, industry trends, and cost-saving strategies for individuals and small businesses.
        </p>
      </header>

      {/* Featured posts */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((post) => (
          <article key={post.slug} className="bg-white rounded-lg shadow-sm overflow-hidden">
            {post.cover ? (
              <div className="relative h-44 w-full">
                <Image src={post.cover} alt={post.title} fill className="object-cover" />
              </div>
            ) : null}
            <div className="p-4">
              <h3 className="text-lg font-semibold">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
              <div className="mt-4 flex items-center justify-between">
                <small className="text-xs text-slate-500">
                  {post.author} {post.date ? `• ${post.date}` : ""}
                </small>
                <Link href={`/blog/${post.slug}`} className="text-sm font-medium underline">
                  Read →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Categories + listing */}
      <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <aside className="lg:col-span-1">
          <div className="sticky top-24">
            <h4 className="text-md font-semibold">Categories</h4>
            <ul className="mt-3 space-y-2">
              {CATEGORIES.map((c) => (
                <li key={c}>
                  <button className="text-slate-700 text-sm">{c}</button>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <h5 className="text-sm font-semibold">CTA</h5>
              <p className="mt-2 text-sm text-slate-600">
                Dive deeper—get expert strategies and case studies for small businesses and individuals.
              </p>
              <Link href="/blog" className="inline-block mt-3 px-4 py-2 rounded border">
                📚 Explore More Blog Posts
              </Link>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-2 space-y-6">
          {POSTS.map((post) => (
            <article key={post.slug} className="p-4 border rounded-lg">
              <div className="flex gap-4 items-start">
                {post.cover && (
                  <div className="w-28 h-20 relative flex-shrink-0">
                    <Image src={post.cover} alt={post.title} fill className="object-cover rounded" />
                  </div>
                )}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{post.excerpt}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <small className="text-xs text-slate-500">
                      {post.author} {post.date ? `• ${post.date}` : ""}
                    </small>
                    <Link href={`/blog/${post.slug}`} className="text-sm font-medium underline">
                      Read →
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
