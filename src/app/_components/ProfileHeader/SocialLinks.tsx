import Image from "next/image";
import { SocialLink } from "./SocialLink";

export function SocialLinks() {
  return (
    <div className="flex gap-2">
      <SocialLink href="https://github.com/salvage0707" label="GitHub">
        <Image
          src="/github/github-mark.svg"
          alt="GitHub"
          width={20}
          height={20}
          className="dark:invert"
        />
      </SocialLink>
      <SocialLink href="https://x.com/malvageee" label="X (Twitter)">
        <Image src="/x/logo-black.png" alt="X" width={20} height={20} />
      </SocialLink>
      <SocialLink href="https://zenn.dev/salvage0707" label="Zenn">
        <Image src="/zenn/logo-only.svg" alt="Zenn" width={20} height={20} />
      </SocialLink>
      <SocialLink href="https://sizu.me/malvageee" label="Sizu">
        <Image src="/sizu/logo.svg" alt="Sizu" width={20} height={20} />
      </SocialLink>
    </div>
  );
}
