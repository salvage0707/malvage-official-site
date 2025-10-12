import type { Metadata } from "next";
import { PageFooter } from "@/components/layouts/PageFooter";
import { AboutSection } from "./_components/AboutSection";
import type { Activity } from "./_components/ActivityTimeline";
import { ActivityTimeline } from "./_components/ActivityTimeline";
import { ProfileHeader } from "./_components/ProfileHeader";
import { SocialLinks } from "./_components/ProfileHeader/SocialLinks";
import activitiesData from "./_data/activities.json";

export const metadata: Metadata = {
  title: {
    absolute: "malvageee",
  },
};

export default function Home() {
  const activities = activitiesData as Activity[];

  return (
    <div className="min-h-screen bg-background">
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
