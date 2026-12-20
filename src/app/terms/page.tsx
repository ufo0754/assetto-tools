import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/terms", {
  title: "Terms of Use",
  description: `Terms of Use for ${SITE_CONFIG.name}.`,
});

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>
        Terms of Use
      </h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} is provided &ldquo;as is&rdquo; for informational and community reference purposes. Assetto Corsa and all related trademarks belong to Kunos Simulazioni and 505 Games. We are an unofficial fan-made companion site and never host copyrighted game files or unofficial downloads.
      </p>
    </div>
  );
}
