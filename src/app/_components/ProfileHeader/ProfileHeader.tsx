import { ProfileAvatar } from "./ProfileAvatar";
import { SocialLinks } from "./SocialLinks";

export function ProfileHeader() {
  return (
    <header>
      <div className="flex items-center gap-4 mb-6">
        <ProfileAvatar />
        <div>
          <h1 className="text-2xl font-bold">malvageee</h1>
          <p className="text-muted-foreground">料理人からエンジニアへ</p>
        </div>
      </div>

      <SocialLinks />
    </header>
  );
}
