// app/components/hero.tsx
import { siteContent } from "@/data/siteContent";
import Image from "next/image";


export default function Hero() {
  const { hero, amazonLink } = siteContent;
  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-10">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            {hero.headline}
          </h1>
          <p className="mt-4 text-lg text-slate-600">{hero.subheading}</p>

          <div className="mt-6 flex gap-3">
            <a
              href={amazonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-5 py-3 rounded-lg bg-slate-900 text-white font-semibold hover:opacity-95"
            >
              {hero.ctaText}
            </a>
            <a
              href="#order"
              className="inline-block px-5 py-3 rounded-lg border border-slate-200"
            >
              Book details
            </a>
          </div>
        </div>

        <div className="w-64 md:w-80 lg:w-96 flex-shrink-0">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            width={480}
            height={680}
            className="rounded-xl shadow-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
}
