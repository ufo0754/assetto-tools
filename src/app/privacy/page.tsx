import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/privacy", {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} covering localStorage, Google Analytics 4, Microsoft Clarity, and advertising cookies.`,
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>
        Privacy Policy
      </h1>
      <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
        Last updated: December 20, 2026
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} does not require user accounts or passwords. Your theme preference (<code>ac_theme</code>) and saved FPS generator selection (<code>ac_fps_preset_v1</code>) are stored locally in your browser via <code>localStorage</code> and are never uploaded to our servers.
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        We may use Google Analytics 4 and Microsoft Clarity (aggregate behavioral analytics and usability diagnostics) to understand site traffic, and may use third-party advertising cookies (such as Google AdSense) to keep the site free. See{" "}
        <a
          href="https://privacy.microsoft.com/privacystatement"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
          style={{ color: "var(--ap-accent)" }}
        >
          Microsoft&apos;s Privacy Statement
        </a>{" "}
        for Clarity details.
      </p>
    </div>
  );
}
