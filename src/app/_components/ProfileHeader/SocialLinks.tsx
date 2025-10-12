import { Github, Twitter } from "lucide-react";
import { SocialLink } from "./SocialLink";

export function SocialLinks() {
  return (
    <div className="flex gap-2">
      <SocialLink href="https://github.com/salvage0707" label="GitHub">
        <Github />
      </SocialLink>
      <SocialLink href="https://x.com/malvageee" label="X (Twitter)">
        <Twitter />
      </SocialLink>
      <SocialLink href="https://zenn.dev/salvage0707" label="Zenn">
        <span className="text-sm font-bold">Z</span>
      </SocialLink>
    </div>
  );
}
