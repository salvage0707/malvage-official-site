import { ProfileAvatar } from "./ProfileAvatar";

export function ProfileHeader() {
  return (
    <header>
      <div className="flex items-center gap-4">
        <ProfileAvatar />
        <div>
          <h1 className="text-2xl font-bold">まるべいじ（malvageee）</h1>
          <p className="text-muted-foreground mt-1">
            元日本料理人のWebエンジニア
          </p>
        </div>
      </div>
    </header>
  );
}
