import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { coreValues } from "@/lib/about";
import { CHURCH_LINKS, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_PATH = "/about";
const TITLE = "About Sacramento Tabernacle";
const DESCRIPTION =
  "Learn about Sacramento Tabernacle, a new Assemblies of God church planting in the Sacramento, California area in 2027. Led by Pastors James and Chelsey Alexander.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "about Sacramento Tabernacle",
    "new church in Sacramento",
    "Sacramento church plant 2027",
    "James and Chelsey Alexander",
    "Assemblies of God Sacramento",
    "SacKids",
    "place of becoming",
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}${PAGE_PATH}`,
    siteName: SITE_NAME,
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}${PAGE_PATH}`,
      url: `${SITE_URL}${PAGE_PATH}`,
      name: `${TITLE} — ${SITE_NAME}`,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@type": "WebSite", "@id": SITE_URL, name: SITE_NAME, url: SITE_URL },
      about: {
        "@type": "Church",
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}${PAGE_PATH}` },
      ],
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 bg-sage-cream">
        {/* Header */}
        <section className="relative bg-sage-cream overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="wash absolute top-0 left-0 w-[1080px] h-[1080px] bg-ocean-mist/20 -translate-x-1/3 -translate-y-1/3" />
            <div className="wash absolute top-1/2 right-0 w-[860px] h-[860px] bg-golden-valley/20" />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 pt-24 md:pt-40 pb-16 md:pb-24">
            <nav aria-label="Breadcrumb" className="mb-6 md:mb-10">
              <ol className="flex items-center gap-2 text-sm text-delta-stone/60">
                <li>
                  <Link
                    href="/"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center hover:text-sycamore transition-colors duration-200"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-delta-stone/70">
                  About
                </li>
              </ol>
            </nav>

            <p className="text-delta-stone/60 text-sm tracking-widest uppercase mb-6">Who We Are</p>
            <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] font-heading font-bold leading-[0.95] text-delta-stone mb-8 max-w-3xl">
              A place of{" "}
              <em className="text-sycamore" style={{ fontStyle: "italic" }}>
                becoming
              </em>
              .
            </h1>

            <div className="max-w-2xl space-y-5 text-delta-stone/70 text-lg leading-relaxed">
              <p>
                The mission of <span className="text-delta-stone font-medium">Sacramento Tabernacle</span>{" "}
                is to be a place of becoming for all who long to know and serve the Lord. Becoming
                takes place as we pursue God, love like Jesus, and sacrifice for purpose.
              </p>
              <p>
                We are a new church planting in the{" "}
                <span className="text-delta-stone font-medium">Sacramento, California</span> area
                through the Assemblies of God, preparing to launch weekly public Sunday services in
                2027. We believe Sacramento is full of people on a journey &mdash; the curious, the
                skeptical, the burned out, and those ready to go deeper in their faith.
              </p>
            </div>

            <div className="mt-10 max-w-2xl rounded-2xl border border-ocean-mist/30 bg-ocean-mist/5 p-6 sm:p-8">
              <p className="text-delta-stone/60 text-xs tracking-[0.2em] uppercase mb-4">
                Anchor Scripture
              </p>
              <blockquote className="text-delta-stone text-lg leading-relaxed font-heading italic">
                &ldquo;Yet to all who did receive Him, to those who believed in His name, He gave
                the right to become children of God.&rdquo;
              </blockquote>
              <p className="text-delta-stone/60 text-sm font-medium mt-3">&mdash; John 1:12</p>
            </div>
          </div>
        </section>

        {/* Core Values / Discipleship Pathway */}
        <section className="bg-sage-cream border-t border-delta-stone/10">
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
            <div className="max-w-2xl mb-12">
              <p className="text-delta-stone/60 text-sm tracking-widest uppercase mb-4">
                Our Core Values
              </p>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-delta-stone mb-4 leading-[1.05]">
                Discipleship Pathway
              </h2>
              <p className="text-delta-stone/70 text-lg leading-relaxed">
                Not becoming a better version of yourself by willpower, but becoming who God
                actually made you to be.
              </p>
            </div>

            <div className="space-y-8">
              {coreValues.map((value) => (
                <article
                  key={value.id}
                  id={value.id}
                  className="rounded-3xl border border-delta-stone/10 bg-sage-cream p-6 sm:p-10"
                >
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="font-heading text-2xl text-delta-stone/50 tabular-nums">
                      {value.number}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-heading font-bold text-delta-stone">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-sycamore text-sm font-medium mb-3">{value.tagline}</p>
                  <p className="text-delta-stone/70 leading-relaxed max-w-3xl mb-6">
                    {value.summary}
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {value.items.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl border border-delta-stone/10 bg-ocean-mist/5 p-5"
                      >
                        <h4 className="font-semibold text-delta-stone mb-1.5">{item.label}</h4>
                        <p className="text-delta-stone/70 text-sm leading-relaxed mb-2">
                          {item.description}
                        </p>
                        <p className="text-sycamore text-xs font-medium">{item.scripture}</p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership, Families & Sacramento Area */}
        <section className="bg-sage-cream border-t border-delta-stone/10">
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-delta-stone/60 text-sm tracking-widest uppercase mb-4">
                Leadership &amp; Denomination
              </p>
              <h2 className="text-3xl font-heading font-bold text-delta-stone mb-5 leading-tight">
                Planted in Sacramento, rooted in historic faith
              </h2>
              <div className="space-y-4 text-delta-stone/70 leading-relaxed">
                <p>
                  Sacramento Tabernacle is led by Founding Pastor{" "}
                  <span className="text-delta-stone font-medium">James Alexander</span> and his wife{" "}
                  <span className="text-delta-stone font-medium">Chelsey</span>, who bring ten years
                  of ministry experience across multiple cities and communities. Together with their
                  four kids, they call Sacramento home and are building a church where God can dwell
                  among His people.
                </p>
                <p>
                  We are planted through the{" "}
                  <span className="text-delta-stone font-medium">Assemblies of God</span> and adhere
                  to its 16 Fundamental Truths. Families are central to who we are: through{" "}
                  <span className="text-delta-stone font-medium">SacKids</span>, we are intentionally
                  designing a safe, joyful, Spirit-filled environment for the next generation from
                  day one.
                </p>
              </div>
              <Link
                href="/statement-of-faith"
                className="inline-flex min-h-[44px] items-center gap-2 mt-6 text-delta-stone font-semibold border-b border-delta-stone/25 pb-0.5 hover:text-sycamore hover:border-sycamore transition-colors duration-200"
              >
                Read our Statement of Faith
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>

            <div>
              <p className="text-delta-stone/60 text-sm tracking-widest uppercase mb-4">
                Pre-Launch in Sacramento
              </p>
              <h2 className="text-3xl font-heading font-bold text-delta-stone mb-5 leading-tight">
                Serving the Greater Sacramento area
              </h2>
              <div className="space-y-4 text-delta-stone/70 leading-relaxed">
                <p>
                  While we are currently finalizing our permanent meeting location in the heart of
                  Sacramento ahead of our 2027 launch, our church community is already active. We
                  gather monthly across the Sacramento area for prayer nights and host{" "}
                  <span className="text-delta-stone font-medium">The Table</span> &mdash; regular
                  launch-team gatherings for worship, vision, and real conversation about what we
                  are building and why.
                </p>
                <p>
                  Whether you have lived in Sacramento for decades or just moved to the area, there
                  is room for you here before our first public Sunday ever begins.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-6">
                <a
                  href={CHURCH_LINKS.launchTeam}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 bg-delta-stone text-sage-cream text-sm font-semibold rounded-full hover:bg-sycamore transition-colors duration-200"
                >
                  Join The Team
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 border border-delta-stone/20 text-delta-stone text-sm font-semibold rounded-full hover:border-sycamore hover:text-sycamore transition-colors duration-200"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
