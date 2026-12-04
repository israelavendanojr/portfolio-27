import type { CSSProperties } from "react";
import { FileText, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { labels, site } from "@/content";

const links: { href: string; label: string; Icon: LucideIcon; external: boolean }[] = [
  { href: site.linkedin, label: labels.linkedin, Icon: Linkedin, external: true },
  { href: site.github, label: labels.github, Icon: Github, external: true },
  { href: site.resume, label: labels.resume, Icon: FileText, external: true },
  { href: `mailto:${site.email}`, label: labels.email, Icon: Mail, external: false },
];

/** Icon-only links to the owner's profiles; each carries its name for screen readers and as a tooltip.
 * Each icon sits in its own mask and gets its index as `--i`, so a parent can stagger a reveal (see `.tagline-links`). */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <nav aria-label={labels.links} className={`print:hidden ${className}`}>
      <ul className="m-0 flex list-none items-center gap-1 p-0">
        {links.map(({ href, label, Icon, external }, i) => (
          <li key={label} className="overflow-hidden">
            <a
              href={href}
              aria-label={label}
              title={label}
              style={{ "--i": i } as CSSProperties}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex p-1.5 text-foreground opacity-60 transition-opacity duration-[280ms] ease-out-expo hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none"
            >
              <Icon aria-hidden="true" className="size-[18px]" strokeWidth={1.75} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
