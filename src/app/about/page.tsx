import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "../../../site.config";

export const metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} and our mission.`,
};

const VALUE_ICONS = [
  <svg key="star" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
  </svg>,
  <svg key="brush" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.078-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.146 6.32a15.996 15.996 0 0 0-4.649 4.763m3.42 3.42a6.776 6.776 0 0 0-3.42-3.42" />
  </svg>,
  <svg key="globe" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>,
];

export default function AboutPage() {
  const { about } = siteConfig;

  return (
    <>
      <Header />
      <main id="main-content" className="pt-32 pb-16 sm:pb-24">
        {/* Hero */}
        <section aria-label="About page hero" className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden mb-16 sm:mb-24">
          <Image
            src={about.heroImage}
            alt={`About ${siteConfig.name}`}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-charcoal/50" />
          <div className="relative z-10 text-center">
            <h1 className="font-heading text-5xl sm:text-6xl text-white">
              Our Story
            </h1>
          </div>
        </section>

        {/* Mission */}
        <section aria-label="Our mission" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
          <div className="max-w-3xl">
            <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-6">
              {about.heading}
            </h2>
            <div className="space-y-4 text-[15px] text-stone-600 leading-relaxed">
              {about.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section aria-label="Our journey timeline" className="bg-cream py-16 sm:py-24 mb-16 sm:mb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-3xl sm:text-4xl text-charcoal text-center mb-12">
              Our Journey
            </h2>
            <div className="space-y-0">
              {about.milestones.map((milestone, i) => (
                <div key={milestone.year} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-terracotta shrink-0 mt-1.5" />
                    {i < about.milestones.length - 1 && (
                      <div className="w-px h-full bg-stone-300 my-1" />
                    )}
                  </div>
                  <div className="pb-8">
                    <span className="text-[13px] font-semibold text-terracotta">
                      {milestone.year}
                    </span>
                    <p className="text-[15px] text-stone-600 mt-1">
                      {milestone.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section aria-label="Our values" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-24">
          <h2 className="font-heading text-3xl sm:text-4xl text-charcoal text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.values.map((value, i) => (
              <div
                key={value.title}
                className="bg-warm-white rounded-lg border border-stone-200 p-6 sm:p-8 shadow-soft"
              >
                <div className="w-12 h-12 rounded-lg bg-terracotta/10 flex items-center justify-center text-terracotta mb-5">
                  {VALUE_ICONS[i % VALUE_ICONS.length]}
                </div>
                <h3 className="font-heading text-xl text-charcoal mb-3">
                  {value.title}
                </h3>
                <p className="text-[14px] text-stone-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section aria-label="Call to action" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-charcoal mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-[15px] text-stone-600 mb-8 max-w-xl mx-auto">
            Browse our curated collection or get in touch for custom
            wholesale pricing.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/collections"
              className="inline-flex items-center justify-center bg-terracotta text-white font-medium rounded-lg px-8 py-3.5 text-[15px] hover:bg-terracotta-dark transition-colors min-w-[180px]"
            >
              Shop Now
            </Link>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center bg-transparent text-charcoal border border-charcoal font-medium rounded-lg px-8 py-3.5 text-[15px] hover:bg-charcoal hover:text-white transition-colors min-w-[180px]"
            >
              Request a Quote
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
