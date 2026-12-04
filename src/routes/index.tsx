import { createFileRoute } from "@tanstack/react-router";
import { labels, site } from "@/content";
import ogImage from "@/assets/og.png.asset.json";
import { TopBar } from "@/components/portfolio/TopBar";
import { Hero } from "@/components/portfolio/Hero";
import { IndexList } from "@/components/portfolio/IndexList";
import { Footer, StackSection } from "@/components/portfolio/Footer";

const url = site.siteUrl ? `${site.siteUrl}/` : "/";
const image = site.siteUrl ? `${site.siteUrl}${ogImage.url}` : null;

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.tagline },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.tagline },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: site.title },
      { name: "twitter:description", content: site.tagline },
      ...(image
        ? [
            { property: "og:image", content: image },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          jobTitle: site.jobTitle,
          worksFor: { "@type": "Organization", name: site.worksFor },
          alumniOf: { "@type": "CollegeOrUniversity", name: site.alumniOf },
          email: `mailto:${site.email}`,
          sameAs: [site.linkedin, site.github],
          ...(site.siteUrl ? { url: site.siteUrl } : {}),
        }),
      },
    ],
  }),
});

function Index() {
  return (
    // No-op touchstart: iOS Safari only applies :active (the tap press states) when a touch listener exists.
    <div id="top" className="min-h-screen bg-background text-foreground" onTouchStart={() => {}}>
      <a
        href="#main"
        className="sr-only z-50 rounded-[4px] bg-foreground px-4 py-3 text-sm font-medium text-background focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {labels.skip}
      </a>
      <div className="mx-auto box-border max-w-[1200px] px-5 sm:px-8">
        <TopBar />
        <main id="main" tabIndex={-1} className="outline-hidden">
          <Hero />
          <IndexList />
          <StackSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
