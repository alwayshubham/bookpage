// app/components/cta-order-block.tsx

import { siteContent } from "@/data/siteContent";

export default function CTAOrderBlock() {
  const { orderBlock, amazonLink } = siteContent;
  return (
    <section id="order" className="mt-10 border-t pt-8">
      <div className="max-w-3xl mx-auto text-center">
        <h3 className="text-2xl font-bold">{orderBlock.heading}</h3>
        <p className="mt-2 text-slate-700">{orderBlock.sub}</p>
        <p className="mt-1 text-sm text-slate-500">{orderBlock.formats}</p>

        <div className="mt-6 flex justify-center gap-4">
          <a
            href={amazonLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-lg bg-slate-900 text-white font-semibold"
          >
            Order on Amazon
          </a>
          <a href="/book" className="inline-block px-6 py-3 rounded-lg border">
            Book Details
          </a>
        </div>

        <div className="mt-6 space-y-2 text-left">
          {siteContent.testimonials.map((t, i) => (
            <blockquote key={i} className="text-slate-600 italic">
              {t}
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
