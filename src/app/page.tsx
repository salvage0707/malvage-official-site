import { ProfileHeader } from "./_components/ProfileHeader";
import { AboutSection } from "./_components/AboutSection";
import { SocialLinks } from "./_components/ProfileHeader/SocialLinks";
import { ActivityTimeline } from "./_components/ActivityTimeline";
import { PageFooter } from "@/components/layouts/PageFooter";
import activitiesData from "./_data/activities.json";
import type { Activity } from "./_components/ActivityTimeline";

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
