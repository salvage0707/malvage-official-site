import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";

interface SocialLinkProps {
  href: string;
  label: string;
  children: ReactNode;
}

export function SocialLink({ href, label, children }: SocialLinkProps) {
  return (
    <Button variant="ghost" size="icon" className="rounded-full" asChild>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
      >
        {children}
      </a>
    </Button>
  );
}
