// app/components/author-teaser.tsx

import { siteContent } from "@/data/siteContent";

export default function AuthorTeaser() {
  const { author } = siteContent;

  return (
    <section className="mt-10 bg-slate-50 p-6 rounded-lg">
      <div className="flex flex-col md:flex-row items-start gap-6">
        <div className="flex-1">
          <h4 className="text-lg font-semibold">Meet {author.name}</h4>
          <p className="mt-3 whitespace-pre-line text-slate-700">{author.teaser}</p>
          <a href="/about" className="mt-4 inline-block text-sm font-medium underline">
            Learn More About Douglas
          </a>
        </div>
      </div>
    </section>
  );
}
