import type { Metadata } from "next";
import { PageFooter } from "@/components/layouts/PageFooter";
import { AboutSection } from "./_components/AboutSection";
import type { Activity } from "./_components/ActivityTimeline";
import { ActivityTimeline } from "./_components/ActivityTimeline";
import { ProfileHeader } from "./_components/ProfileHeader";
import { SocialLinks } from "./_components/ProfileHeader/SocialLinks";
import activitiesData from "./_data/activities.json";
import { profileName, siteDescription, siteName, siteUrl } from "./_data/site";

const title = "まるべいじ（malvageee）｜Webエンジニア";
const homepageUrl = `${siteUrl}/`;

export const metadata: Metadata = {
  title: {
    absolute: title,
  },
  alternates: {
    canonical: homepageUrl,
  },
  openGraph: {
    title,
    description: siteDescription,
    url: homepageUrl,
    siteName,
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteDescription,
    creator: "@malvageee",
  },
};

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
      jobTitle: "Webエンジニア",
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

export default function Home() {
  const activities = activitiesData as Activity[];

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json">
        {JSON.stringify(structuredData).replace(/</g, "\\u003c")}
      </script>
      <main className="max-w-2xl mx-auto px-6 py-16">
        <div className="space-y-16">
          <div className="space-y-8">
            <ProfileHeader />
            <AboutSection />
            <SocialLinks />
          </div>
          <ActivityTimeline activities={activities} />
        </div>
        <PageFooter />
      </main>
    </div>
  );
}
