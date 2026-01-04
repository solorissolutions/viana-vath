import Link from "next/link";

const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/press", label: "Press" },
  { href: "/motion", label: "Motion" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed top-0 z-50 w-full bg-background/70 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:px-10 lg:px-16">
        <Link
          href="/"
          className="font-serif text-[18px] tracking-[0.28em] text-foreground/70"
          aria-label="Viana Vath"
        >
          VIANA VATH
        </Link>
        <nav aria-label="Primary">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-[11px] uppercase tracking-[0.26em] text-foreground/60">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent/60"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="h-px w-full bg-line" />
    </header>
  );
}
