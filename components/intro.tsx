// app/components/intro.tsx

import { siteContent } from "@/data/siteContent";


export default function Intro() {
  const { intro } = siteContent;

  return (
    <section className="mt-8 prose prose-slate max-w-none">
      <h2 className="text-2xl font-semibold">{intro.title}</h2>
      <p className="mt-3 whitespace-pre-line">{intro.paragraph}</p>
    </section>
  );
}
