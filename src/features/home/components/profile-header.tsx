export function ProfileHeader() {
  return (
    <header>
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
          <img
            src="/malvageee/icon.png"
            alt="Malvage Profile"
            width={64}
            height={64}
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="text-2xl font-bold">まるべいじ（malvageee）</h1>
          <p className="text-muted-foreground mt-1">元日本料理人のWebエンジニア</p>
        </div>
      </div>
    </header>
  );
}
