import { Link } from "@tanstack/react-router";

const links = [
  { to: "/about", label: "About" },
  { to: "/faq", label: "How to use" },
  { to: "/contact", label: "Contact" },
] as const;

export function FooterCredit({ className }: { className?: string }) {
  return (
    <p className={className}>
      <a href="https://jascmartin.com" target="_blank" rel="noopener" className="hover:text-ink">
        Built by Jason Martin Consulting
      </a>
    </p>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-8 text-xs leading-relaxed text-muted">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p>Knowing Faith · knowing.faith</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-1">
            {links.map((link) => (
              <Link key={link.to} to={link.to} className="inline-flex min-h-11 items-center hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
          <p>ESV® from Crossway. Text is fetched when you ask for a passage.</p>
        </div>
        <FooterCredit className="mt-3" />
      </div>
    </footer>
  );
}
