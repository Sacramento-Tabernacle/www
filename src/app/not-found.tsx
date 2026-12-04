import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 bg-sage-cream">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="wash absolute top-0 left-0 w-[960px] h-[960px] bg-ocean-mist/20 -translate-x-1/3 -translate-y-1/3" />
          </div>

          <div className="relative max-w-3xl mx-auto px-6 pt-32 md:pt-44 pb-24 md:pb-32">
            <p className="text-delta-stone/60 text-sm tracking-widest uppercase mb-6">
              404 — Page Not Found
            </p>
            <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] font-heading font-bold leading-[0.95] text-delta-stone mb-6">
              We couldn&rsquo;t find that{" "}
              <em className="text-sycamore" style={{ fontStyle: "italic" }}>
                page
              </em>
              .
            </h1>
            <p className="text-delta-stone/70 text-lg leading-relaxed mb-10 max-w-xl">
              The link you followed may have moved or doesn&rsquo;t exist. You can head back home
              or explore more about Sacramento Tabernacle below.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 px-7 py-3.5 bg-delta-stone text-sage-cream text-sm font-semibold rounded-full hover:bg-sycamore transition-colors duration-200"
              >
                Back to Home
                <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 px-6 py-3.5 border border-delta-stone/20 text-delta-stone text-sm font-semibold rounded-full hover:border-sycamore hover:text-sycamore transition-colors duration-200"
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 px-6 py-3.5 border border-delta-stone/20 text-delta-stone text-sm font-semibold rounded-full hover:border-sycamore hover:text-sycamore transition-colors duration-200"
              >
                Contact
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
