import { Github, Twitter } from "lucide-react";
import { SocialLink } from "./SocialLink";

export function SocialLinks() {
  return (
    <div className="flex gap-2">
      <SocialLink href="https://github.com/yourusername" label="GitHub">
        <Github />
      </SocialLink>
      <SocialLink href="https://twitter.com/yourusername" label="X (Twitter)">
        <Twitter />
      </SocialLink>
      <SocialLink href="https://zenn.dev/yourusername" label="Zenn">
        <span className="text-sm font-bold">Z</span>
      </SocialLink>
    </div>
  );
}
