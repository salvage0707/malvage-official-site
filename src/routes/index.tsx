import { createFileRoute } from "@tanstack/react-router";

import { activities } from "#/features/home/activities";
import { AboutSection } from "#/features/home/components/about-section";
import { ActivityTimeline } from "#/features/home/components/activity-timeline";
import { ProfileHeader } from "#/features/home/components/profile-header";
import { SocialLinks } from "#/features/home/components/social-links";
import { PageFooter } from "#/shared/ui/page-footer";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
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
