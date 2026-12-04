import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";

const PAGE_PATH = "/privacy";
const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How Sacramento Tabernacle handles website analytics and information submitted through our Planning Center / Church Center launch team, prayer request, event, and giving forms.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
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
      "@type": "WebPage",
      "@id": `${SITE_URL}${PAGE_PATH}`,
      url: `${SITE_URL}${PAGE_PATH}`,
      name: `${TITLE} — ${SITE_NAME}`,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@type": "WebSite", "@id": SITE_URL, name: SITE_NAME, url: SITE_URL },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${SITE_URL}${PAGE_PATH}` },
      ],
    },
  ],
};

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 bg-sage-cream">
        <section className="relative bg-sage-cream overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="wash absolute top-0 left-0 w-[1080px] h-[1080px] bg-ocean-mist/20 -translate-x-1/3 -translate-y-1/3" />
          </div>

          <div className="relative max-w-4xl mx-auto px-6 pt-24 md:pt-40 pb-16 md:pb-28">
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
                  Privacy Policy
                </li>
              </ol>
            </nav>

            <p className="text-delta-stone/60 text-sm tracking-widest uppercase mb-6">
              Privacy &amp; Trust
            </p>
            <h1 className="text-[clamp(2.5rem,7vw,4.75rem)] font-heading font-bold leading-[0.95] text-delta-stone mb-6">
              Privacy{" "}
              <em className="text-sycamore" style={{ fontStyle: "italic" }}>
                Policy
              </em>
            </h1>
            <p className="text-delta-stone/60 text-sm mb-12">
              Effective 2026 &middot; {SITE_NAME}, Sacramento, California
            </p>

            <div className="space-y-10 text-delta-stone/75 leading-relaxed">
              <section>
                <h2 className="text-2xl font-heading font-bold text-delta-stone mb-3">
                  Our commitment to your privacy
                </h2>
                <p>
                  {SITE_NAME} respects your privacy and handles the information you share with care.
                  This website ({SITE_URL}) is an informational site for our church plant in
                  Sacramento, California. We do not sell, rent, or trade your personal information,
                  and we do not run third-party advertising trackers or retargeting pixels.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-delta-stone mb-3">
                  Website analytics
                </h2>
                <p>
                  We use privacy-focused Vercel Analytics to understand overall site traffic &mdash;
                  such as page views, general geographic region, and referring websites &mdash; so
                  we can improve how people in Sacramento find our church. This analytics data is
                  aggregated and does not build personal advertising profiles or track you across
                  other websites.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-delta-stone mb-3">
                  Forms, prayer requests, events, and online giving
                </h2>
                <p>
                  When you click to join the launch team, submit a prayer request, register for an
                  event, or give online, you are directed to our church management platform hosted
                  by Planning Center / Church Center (<code>sactabernacle.churchcenter.com</code>).
                  Any personal details you choose to provide there &mdash; such as your name, email
                  address, phone number, prayer request, or donation details &mdash; are used solely
                  for pastoral care, prayer, volunteer coordination, event communication, or
                  processing charitable contributions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-delta-stone mb-3">
                  Prayer request confidentiality
                </h2>
                <p>
                  Prayer requests submitted to {SITE_NAME} are shared only with our pastoral
                  leadership and trusted prayer team so we can pray with you. We never publish
                  private prayer needs publicly without your explicit permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-heading font-bold text-delta-stone mb-3">
                  Your choices and data requests
                </h2>
                <p>
                  You can opt out of church email or text updates at any time, or ask us to update
                  or delete contact information you have submitted. To make a request or ask a
                  question about this policy, visit our{" "}
                  <Link
                    href="/contact"
                    className="text-sycamore font-semibold border-b border-sycamore/30 pb-0.5 hover:border-sycamore transition-colors duration-200"
                  >
                    Contact page
                  </Link>
                  {CONTACT_EMAIL ? (
                    <>
                      {" "}
                      or email{" "}
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-sycamore font-semibold border-b border-sycamore/30 pb-0.5 hover:border-sycamore transition-colors duration-200"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </>
                  ) : null}
                  .
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
