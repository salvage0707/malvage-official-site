import type { ReactNode } from "react";
import { Button } from "#/shared/ui/button";

interface SocialLinkProps {
  href: string;
  label: string;
  children: ReactNode;
}

function SocialLink({ href, label, children }: SocialLinkProps) {
  return (
    <Button variant="ghost" size="icon" className="rounded-full" asChild>
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
        {children}
      </a>
    </Button>
  );
}

export function SocialLinks() {
  return (
    <div className="flex gap-2">
      <SocialLink href="https://github.com/salvage0707" label="GitHub">
        <img
          src="/github/github-mark.svg"
          alt="GitHub"
          width={20}
          height={20}
          className="dark:invert"
        />
      </SocialLink>
      <SocialLink href="https://x.com/malvageee" label="X (Twitter)">
        <img src="/x/logo-black.png" alt="X" width={20} height={20} />
      </SocialLink>
      <SocialLink href="https://zenn.dev/salvage0707" label="Zenn">
        <img src="/zenn/logo-only.svg" alt="Zenn" width={20} height={20} />
      </SocialLink>
      <SocialLink href="https://sizu.me/malvageee" label="Sizu">
        <img src="/sizu/logo.svg" alt="Sizu" width={20} height={20} />
      </SocialLink>
    </div>
  );
}
