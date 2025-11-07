// app/book/page.tsx
import Image from "next/image";
import { siteContent } from "../../data/siteContent";

export const metadata = {
  title: "Book — Breaking the Monopoly",
  description:
    "Learn about Breaking the Monopoly: The Fight for Affordability — by Douglas Muhlbauer. Discover how to reform healthcare and reclaim affordable care."
};

export default function BookPage() {
  const { book } = siteContent;

  return (
    <main className="max-w-5xl mx-auto px-6 py-12">
      {/* Title and Cover */}
      <section className="flex flex-col lg:flex-row gap-10 items-start">
        <div className="lg:w-2/3">
          <h1 className="text-3xl md:text-4xl font-extrabold">
            {book.title}
          </h1>
          <p className="mt-3 text-lg text-slate-600">{book.subtitle}</p>
          <p className="mt-6 whitespace-pre-line text-slate-700 leading-relaxed">
            {book.description}
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={book.amazonLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 rounded-lg bg-slate-900 text-white font-semibold"
            >
              🛒 Order on Amazon
            </a>
            {book.pdfSample && (
              <a
                href={book.pdfSample}
                target="_blank"
                className="inline-block px-6 py-3 rounded-lg border"
              >
                📄 Download Sample PDF
              </a>
            )}
          </div>
        </div>

        <div className="lg:w-1/3">
          <Image
            src={book.image}
            alt={book.imageAlt}
            width={400}
            height={600}
            className="rounded-xl shadow-lg"
            priority
          />
        </div>
      </section>

      {/* What You’ll Learn */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">What You’ll Learn</h2>
        <ul className="space-y-2 list-inside">
          {book.whatYouLearn.map((point, i) => (
            <li key={i} className="text-slate-700">
              {point}
            </li>
          ))}
        </ul>
      </section>

      {/* Why Buy Section */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Why Buy Breaking the Monopoly?</h2>
        <ul className="space-y-2 list-inside">
          {book.whyBuy.map((item, i) => (
            <li key={i} className="text-slate-700">
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* CTA again */}
      <section className="mt-12 border-t pt-8 text-center">
        <h3 className="text-xl font-bold mb-2">
          Get Your Copy of Breaking the Monopoly Today
        </h3>
        <p className="text-slate-600 mb-6">
          Empower yourself with insights and become part of the fight for affordable healthcare.
        </p>
        <a
          href={book.amazonLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 rounded-lg bg-slate-900 text-white font-semibold"
        >
          Buy on Amazon →
        </a>
      </section>
    </main>
  );
}
