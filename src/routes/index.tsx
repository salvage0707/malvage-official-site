import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "#/components/home/AboutSection";
import { ActivityTimeline } from "#/components/home/ActivityTimeline";
import { CaseStudiesSection } from "#/components/home/CaseStudiesSection";
import { ContactSection } from "#/components/home/ContactSection";
import { HeroSection } from "#/components/home/HeroSection";
import { ServicesSection } from "#/components/home/ServicesSection";
import { PageFooter } from "#/components/layouts/PageFooter";
import { profileName, siteDescription, siteName, siteUrl } from "#/data/site";
import { getActivities } from "#/lib/activities";

const title = "まるべいじ（malvageee）｜開発支援・技術顧問";
const homepageUrl = `${siteUrl}/`;
const ogImageUrl = `${siteUrl}/opengraph-image.png`;
const profileId = `${homepageUrl}#person`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": profileId,
      name: profileName,
      alternateName: siteName,
      url: homepageUrl,
      image: `${siteUrl}/malvageee/icon.png`,
      jobTitle: "Webエンジニア / 開発支援・技術顧問",
      knowsAbout: [
        "React",
        "TypeScript",
        "Webアプリケーション開発",
        "AI開発ツール導入",
        "開発プロセス改善",
      ],
      sameAs: [
        "https://github.com/salvage0707",
        "https://x.com/malvageee",
        "https://zenn.dev/salvage0707",
        "https://sizu.me/malvageee",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${homepageUrl}#website`,
      url: homepageUrl,
      name: siteName,
      description: siteDescription,
      inLanguage: "ja",
      publisher: { "@id": profileId },
    },
  ],
};

export const Route = createFileRoute("/")({
  loader: () => getActivities(),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: siteDescription },
      { property: "og:title", content: title },
      { property: "og:description", content: siteDescription },
      { property: "og:url", content: homepageUrl },
      { property: "og:site_name", content: siteName },
      { property: "og:locale", content: "ja_JP" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: `${profileName}の開発支援・技術顧問サイト`,
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: siteDescription },
      { name: "twitter:creator", content: "@malvageee" },
      { name: "twitter:image", content: ogImageUrl },
    ],
    links: [{ rel: "canonical", href: homepageUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const activities = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background">
      <main>
        <HeroSection />
        <div className="mx-auto max-w-5xl px-6 pb-16">
          <ServicesSection />
          <CaseStudiesSection />
          <AboutSection />
          <ActivityTimeline activities={activities} limit={8} />
          <ContactSection />
        </div>
      </main>
      <PageFooter />
    </div>
  );
}
