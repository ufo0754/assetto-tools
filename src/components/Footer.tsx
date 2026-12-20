import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export function Footer() {
  return (
    <footer
      className="border-t py-8 text-xs"
      style={{
        backgroundColor: "var(--ap-footer-bg)",
        borderColor: "var(--ap-border)",
        color: "var(--ap-muted)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-5 px-4 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl space-y-1">
            <p className="font-semibold" style={{ color: "var(--ap-text)" }}>
              {SITE_CONFIG.name} (Steam App {SITE_CONFIG.steamAppId})
            </p>
            <p className="leading-relaxed">
              Unofficial fan-made companion tool &amp; database for Assetto Corsa. Not affiliated with or endorsed by Kunos Simulazioni or 505 Games.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/csp-030-vs-ac-evo" className="hover:underline">
              CSP 0.3.0 vs AC EVO
            </Link>
            <Link href="/about" className="hover:underline">
              About
            </Link>
            <Link href="/privacy" className="hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
          </div>
        </div>
        <div
          className="flex flex-wrap items-center gap-3 border-t pt-4 text-[11px]"
          style={{ borderColor: "var(--ap-border)" }}
        >
          <span>Sister Guides:</span>
          {SITE_CONFIG.sisterSites.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
