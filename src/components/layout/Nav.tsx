"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { focusRing, iconButton } from "@/components/ui/styles";
import { profile } from "@/content/data/profile";

// Page links join this list as their routes ship — the nav never points at
// a route that doesn't exist yet.
const links: Array<{ href: string; label: string }> = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/notes", label: "Notes" },
  { href: "/coursework", label: "Coursework" },
  { href: "/contact", label: "Contact" },
];

const linkClasses = cn(
  "rounded-sm px-3 py-2 text-sm transition-colors",
  focusRing,
);

/** Exact match, plus anything nested under a section (a case study, a note). */
function isCurrentPage(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  href,
  label,
  pathname,
  onClick,
  className,
}: {
  href: string;
  label: string;
  pathname: string;
  onClick?: () => void;
  className?: string;
}) {
  const current = isCurrentPage(pathname, href);
  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
      className={cn(
        linkClasses,
        current ? "text-foreground" : "text-muted hover:text-foreground",
        className,
      )}
    >
      {label}
    </Link>
  );
}

function GitHubLink({ className }: { className?: string }) {
  return (
    <a
      href={profile.github}
      aria-label="GitHub"
      className={cn(iconButton, className)}
    >
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 2.88-.39c.98 0 1.96.13 2.88.39 2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
      </svg>
    </a>
  );
}

/**
 * Sticky header that hides on scroll-down and reveals on scroll-up (or when
 * anything inside it receives focus). Below `sm` the page links live in a
 * disclosure menu so nothing overflows a 375px viewport.
 */
export function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setHidden(y > lastY.current && y > 80);
        lastY.current = y;
        ticking = false;
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      onFocusCapture={() => setHidden(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur transition-transform duration-300 ease-out motion-reduce:transition-none",
        hidden && !menuOpen && "-translate-y-full",
      )}
    >
      <Container className="flex h-16 items-center justify-between">
        {/* Badge + wordmark, one link. The mark takes currentColor, so it
            tracks the same hover/theme transition as the text beside it. */}
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2.5 rounded-sm font-mono text-sm text-muted transition-colors hover:text-foreground",
            focusRing,
            "focus-visible:outline-offset-4",
          )}
        >
          <Logo className="h-5" />
          <span>shaostassen.com</span>
        </Link>

        <nav aria-label="Site" className="flex items-center gap-1">
          <div className="hidden items-center gap-1 sm:flex">
            {links.map((l) => (
              <NavLink key={l.href} {...l} pathname={pathname} />
            ))}
            <GitHubLink />
          </div>
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className={cn(iconButton, "sm:hidden")}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </nav>
      </Container>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-border sm:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((l) => (
              <NavLink
                key={l.href}
                {...l}
                pathname={pathname}
                onClick={() => setMenuOpen(false)}
                className="py-3"
              />
            ))}
            <a
              href={profile.github}
              onClick={() => setMenuOpen(false)}
              className={cn(
                linkClasses,
                "py-3 text-muted hover:text-foreground",
              )}
            >
              GitHub ↗
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
