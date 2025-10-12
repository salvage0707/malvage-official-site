import Image from "next/image";

export function ProfileAvatar() {
  return (
    <div className="w-16 h-16 rounded-full overflow-hidden bg-primary/10 flex items-center justify-center">
      <Image
        src="/malvageee/icon.png"
        alt="Malvage Profile"
        width={64}
        height={64}
        className="object-cover"
      />
    </div>
  );
}
