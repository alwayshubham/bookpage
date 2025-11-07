// app/page.tsx

import AuthorTeaser from "@/components/author-teaser";
import Chapters from "@/components/chapters";
import CTAOrderBlock from "@/components/cta-order-block";
import Hero from "@/components/hero";
import Intro from "@/components/intro";
import WhyRead from "@/components/why-read";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="max-w-4xl mx-auto px-6 py-10">
        <Intro />
        <WhyRead />
        <Chapters />
        <AuthorTeaser />
        <CTAOrderBlock />
      </section>
    </>
  );
}
