// app/blog/[slug]/page.tsx
import { notFound } from "next/navigation";
import Image from "next/image";
import { POSTS } from "../../../data/posts";

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export default function PostPage({ params }: Params) {
  const post = POSTS.find((p) => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <article>
        <header>
          <h1 className="text-3xl font-extrabold">{post.title}</h1>
          <div className="mt-2 text-sm text-slate-500">
            {post.author} {post.date ? `• ${post.date}` : ""}
          </div>
          {post.cover && (
            <div className="mt-6 w-full h-[400px] relative">
              <Image src={post.cover} alt={post.title} fill className="object-cover rounded-lg" />
            </div>
          )}
        </header>

        <section className="mt-8 prose prose-slate">
          {post.content ? (
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          ) : (
            <p>
              This post is a placeholder. Paste the full post content into <code>data/posts.ts</code> under the post&apos;s <code>content</code> property (HTML/JSX string), or convert the blog to MDX for richer editing.
            </p>
          )}
        </section>
      </article>
    </main>
  );
}
