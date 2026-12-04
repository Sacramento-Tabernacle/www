import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CHURCH_LINKS, CONTACT_EMAIL, SITE_NAME, SITE_URL } from "@/lib/site";
import { socials } from "@/lib/socials";

const PAGE_PATH = "/contact";
const TITLE = "Contact Us";
const DESCRIPTION =
  "Get in touch with Sacramento Tabernacle in the Sacramento, California area. Join the 2027 launch team, submit a prayer request, RSVP for pre-launch gatherings, or connect on social media.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "contact Sacramento Tabernacle",
    "Sacramento church prayer request",
    "join Sacramento church launch team",
    "Sacramento Tabernacle location",
    "Sacramento California church plant",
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
      "@type": "ContactPage",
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
        { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}${PAGE_PATH}` },
      ],
    },
  ],
};

const contactChannels = [
  {
    eyebrow: "Launch Team",
    title: "Join the launch team",
    description:
      "Interested in helping build Sacramento Tabernacle before our 2027 launch? Fill out our launch team form to hear about The Table gatherings and volunteer opportunities.",
    label: "Join The Team",
    href: CHURCH_LINKS.launchTeam,
  },
  {
    eyebrow: "Pastoral Care",
    title: "Submit a prayer request",
    description:
      "Whatever you are walking through, you do not have to carry it alone. Share a prayer need directly with Pastors James and Chelsey Alexander and our prayer team.",
    label: "Request Prayer",
    href: CHURCH_LINKS.prayerRequest,
  },
  {
    eyebrow: "Gatherings",
    title: "Upcoming events",
    description:
      "We gather regularly across the Sacramento area for monthly prayer nights, community hangouts, and pre-launch team meetups. View upcoming dates and RSVP online.",
    label: "View Events",
    href: CHURCH_LINKS.events,
  },
  {
    eyebrow: "Generosity",
    title: "Partner financially",
    description:
      "Want to invest in planting a new life-giving church in Sacramento? You can give securely online anytime through our Church Center giving portal.",
    label: "Give Online",
    href: CHURCH_LINKS.giving,
  },
];

export default function ContactPage() {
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
                  Contact
                </li>
              </ol>
            </nav>

            <p className="text-delta-stone/60 text-sm tracking-widest uppercase mb-6">
              Get In Touch
            </p>
            <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] font-heading font-bold leading-[0.95] text-delta-stone mb-8 max-w-3xl">
              Connect with{" "}
              <em className="text-sycamore" style={{ fontStyle: "italic" }}>
                Sacramento Tabernacle
              </em>
              .
            </h1>

            <div className="max-w-2xl space-y-5 text-delta-stone/70 text-lg leading-relaxed">
              <p>
                Whether you are exploring faith, looking for a new church community in the
                Sacramento area, or interested in being part of our 2027 launch team, we would love
                to hear from you.
              </p>
              {CONTACT_EMAIL && (
                <p>
                  Direct email:{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-sycamore font-semibold border-b border-sycamore/30 pb-0.5 hover:border-sycamore transition-colors duration-200"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Contact channels */}
        <section className="bg-sage-cream pb-16 md:pb-24">
          <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 gap-6">
            {contactChannels.map((channel) => (
              <div
                key={channel.title}
                className="rounded-3xl border border-delta-stone/10 bg-ocean-mist/5 p-8 flex flex-col justify-between"
              >
                <div>
                  <p className="text-delta-stone/60 text-xs tracking-widest uppercase mb-3">
                    {channel.eyebrow}
                  </p>
                  <h2 className="text-2xl font-heading font-bold text-delta-stone mb-3">
                    {channel.title}
                  </h2>
                  <p className="text-delta-stone/70 leading-relaxed mb-6">{channel.description}</p>
                </div>
                <div>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 bg-delta-stone text-sage-cream text-sm font-semibold rounded-full hover:bg-sycamore transition-colors duration-200"
                  >
                    {channel.label}
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Location & Social */}
        <section className="bg-sage-cream border-t border-delta-stone/10">
          <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-delta-stone/60 text-sm tracking-widest uppercase mb-4">
                Service Area &amp; Location
              </p>
              <h2 className="text-3xl font-heading font-bold text-delta-stone mb-4 leading-tight">
                Greater Sacramento, California
              </h2>
              <div className="space-y-4 text-delta-stone/70 leading-relaxed">
                <p>
                  Sacramento Tabernacle is being planted to serve Sacramento and the Greater
                  Sacramento, California area. We are currently finalizing our permanent home base
                  in the heart of the city ahead of our 2027 Sunday launch.
                </p>
                <p>
                  Until our permanent Sunday venue is announced, locations for monthly prayer nights
                  and launch-team gatherings are shared directly when you RSVP through our{" "}
                  <a
                    href={CHURCH_LINKS.events}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sycamore font-semibold border-b border-sycamore/30 pb-0.5 hover:border-sycamore transition-colors duration-200"
                  >
                    Upcoming Events
                  </a>{" "}
                  page or join our launch team updates.
                </p>
              </div>
            </div>

            <div>
              <p className="text-delta-stone/60 text-sm tracking-widest uppercase mb-4">
                Follow Along
              </p>
              <h2 className="text-3xl font-heading font-bold text-delta-stone mb-4 leading-tight">
                Social media
              </h2>
              <p className="text-delta-stone/70 leading-relaxed mb-6">
                We share updates, prayer prompts, and gathering announcements as we build in the
                open across Sacramento.
              </p>
              <div className="space-y-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[64px] items-center justify-between gap-4 rounded-2xl border border-delta-stone/15 px-5 py-3 text-delta-stone hover:border-sycamore hover:text-sycamore transition-colors duration-200"
                  >
                    <span>
                      <span className="block font-semibold">{social.name}</span>
                      <span className="block text-sm text-delta-stone/60">{social.handle}</span>
                    </span>
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
