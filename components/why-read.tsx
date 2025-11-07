// app/components/why-read.tsx

import { siteContent } from "@/data/siteContent";

export default function WhyRead() {
  const { whyRead } = siteContent;
  return (
    <section className="mt-8">
      <h3 className="text-xl font-semibold">Why Read Breaking the Monopoly?</h3>
      <ul className="mt-3 space-y-2 list-inside">
        {whyRead.bullets.map((b, i) => (
          <li key={i} className="text-slate-700">
            {b}
          </li>
        ))}
      </ul>
    </section>
  );
}
