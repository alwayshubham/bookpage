// app/components/chapters.tsx

import { siteContent } from "@/data/siteContent";

export default function Chapters() {
  const { chaptersIntro, chapters } = siteContent;
  return (
    <section className="mt-8">
      <h3 className="text-xl font-semibold">{chaptersIntro.title}</h3>
      <p className="mt-2 text-slate-600">{chaptersIntro.blurb}</p>

      <ol className="mt-4 space-y-2 list-decimal ml-5 text-slate-800">
        {chapters.map((c, idx) => (
          <li key={idx}>{c.replace(/^\d+\.\s*/, "") /* keep full line text */}</li>
        ))}
      </ol>
    </section>
  );
}
