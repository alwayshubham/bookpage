// app/about/page.tsx
import Image from "next/image";
import { siteContent } from "../../data/siteContent";

export const metadata = {
  title: "About — Douglas Muhlbauer",
  description: "Learn about Douglas Muhlbauer — his mission to make healthcare affordable and why he wrote Breaking the Monopoly."
};

export default function AboutPage() {
  const { about } = siteContent;

  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <header className="flex flex-col md:flex-row items-start gap-6">
        <div className="flex-1">
          <h1 className="text-3xl md:text-4xl font-extrabold">{about.headline}</h1>
          <p className="mt-4 text-slate-700">{/* optional short kicker */}</p>
        </div>

        <div className="w-44 h-44 md:w-56 md:h-56 rounded-xl overflow-hidden ring-1 ring-slate-200 flex-shrink-0">
          <Image
            src={about.image}
            alt={about.imageAlt}
            width={320}
            height={320}
            className="object-cover"
            priority
          />
        </div>
      </header>

      <section className="mt-8 prose prose-slate">
        <h2 className="text-xl font-semibold">Biography</h2>
        <p className="whitespace-pre-line">{about.biography}</p>
      </section>

      <section className="mt-8">
        <h3 className="text-lg font-semibold">{about.missionTitle}</h3>
        <ul className="mt-3 list-inside space-y-2">
          {about.missionBullets.map((m: string, i: number) => (
            <li key={i} className="text-slate-700">
              {m}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-slate-600">
          Douglas’s innovative approach has helped countless organizations reduce healthcare costs without compromising quality — proving that affordability and access can go hand-in-hand.
        </p>
      </section>

      <section className="mt-8 prose prose-slate">
        <h3 className="text-lg font-semibold">{about.whyIWroteItTitle}</h3>
        <p className="whitespace-pre-line">{about.whyIWroteIt}</p>
      </section>

      <section className="mt-8 border-t pt-8">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href={about.ctas.amazon}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-lg bg-slate-900 text-white font-semibold"
          >
            📘 Read Breaking the Monopoly
          </a>

          <a
            href={about.ctas.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 rounded-lg border"
          >
            📩 Contact Douglas
          </a>
        </div>
      </section>
    </main>
  );
}
