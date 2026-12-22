import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import Dashboard from "../../../static/dashboard-ui/src/Dashboard";
import Frozen from "../../../static/dashboard-ui/src/Frozen";
import Period from "../../../static/dashboard-ui/src/Period";
import Gaps from "../../../static/dashboard-ui/src/Gaps";
import Packs from "../../../static/dashboard-ui/src/Packs";
import Verify from "../../../static/dashboard-ui/src/Verify";
import Verified from "../../../static/dashboard-ui/src/Verified";
import Export from "../../../static/dashboard-ui/src/Export";
import Options from "../../../static/dashboard-ui/src/Options";
import Ready from "../../../static/dashboard-ui/src/Ready";
import Report from "../../../static/dashboard-ui/src/Report";
import Answer from "../../../static/dashboard-ui/src/Answer";
import Scope from "../../../static/dashboard-ui/src/Scope";
import Assistant from "../../../static/dashboard-ui/src/Assistant";
import Issue from "../../../static/panel-ui/src/Issue";
import Controls from "../../../static/admin-ui/src/Controls";
import Settings from "../../../static/admin-ui/src/Settings";
import Framework from "../../../static/admin-ui/src/Framework";
import Requirements from "../../../static/admin-ui/src/Requirements";
import Test from "../../../static/admin-ui/src/Test";
import Freeze from "../../../static/dashboard-ui/src/Freeze";
import Production from "../../../static/admin-ui/src/Production";
import Preview from "../../../static/dashboard-ui/src/Preview";
const pages = {
  dashboard: Dashboard,
  frozen: Frozen,
  period: Period,
  gaps: Gaps,
  packs: Packs,
  verify: Verify,
  verified: Verified,
  export: Export,
  options: Options,
  ready: Ready,
  report: Report,
  answer: Answer,
  scope: Scope,
  assistant: Assistant,
  issue: Issue,
  controls: Controls,
  settings: Settings,
  framework: Framework,
  requirements: Requirements,
  test: Test,
  freeze: Freeze,
  production: Production,
  preview: Preview,
};
const contentDocs: Record<string, { title: string; file: string }> = {
  privacy: { title: "Privacy Policy", file: "privacy.md" },
  eula: { title: "End-User License Agreement (EULA)", file: "eula.md" },
  docs: { title: "Documentation", file: "docs.md" },
  security: { title: "Security & Runs on Atlassian", file: "security.md" },
  disclaimer: { title: "Compliance Disclaimer", file: "disclaimer.md" },
  support: { title: "Support", file: "support.md" },
};

function renderMarkdownBlocks(raw: string) {
  const lines = raw
    .split("\n")
    .filter((l) => !l.trim().startsWith("> **Human review required"));
  return lines.map((line, i) => {
    const t = line.trim();
    if (!t) return <div key={i} style={{ height: 10 }} />;
    if (t.startsWith("# "))
      return (
        <h1 key={i} style={{ fontSize: 32, fontWeight: 700, margin: "0 0 16px", color: "#172b4d" }}>
          {t.slice(2)}
        </h1>
      );
    if (t.startsWith("## "))
      return (
        <h2 key={i} style={{ fontSize: 20, fontWeight: 700, margin: "28px 0 10px", color: "#172b4d" }}>
          {t.slice(3)}
        </h2>
      );
    if (t.startsWith("### "))
      return (
        <h3 key={i} style={{ fontSize: 16, fontWeight: 700, margin: "20px 0 8px", color: "#172b4d" }}>
          {t.slice(4)}
        </h3>
      );
    if (t.startsWith("- ") || /^\d+\.\s/.test(t))
      return (
        <p key={i} style={{ margin: "4px 0 4px 18px", lineHeight: 1.65, color: "#44546f" }}>
          • {t.replace(/^(-\s|\d+\.\s)/, "").replace(/\*\*/g, "").replace(/`/g, "")}
        </p>
      );
    return (
      <p key={i} style={{ margin: "6px 0", lineHeight: 1.7, color: "#44546f" }}>
        {t.replace(/\*\*/g, "").replace(/`/g, "")}
      </p>
    );
  });
}

export function generateStaticParams() {
  return [...Object.keys(pages), ...Object.keys(contentDocs)].map((screen) => ({
    screen,
  }));
}
export default async function Screen({ params }: PageProps<"/[screen]">) {
  const { screen } = await params;
  const installUrl =
    process.env.NEXT_PUBLIC_INSTALL_URL ||
    "https://developer.atlassian.com/console/install/da180c50-8be4-4fcd-99db-120dfa1b5e7b?signature=AYABeFTQkxTuzzafwLo0clkXkYwAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBnE6NFW3OKv%2FMjcMs9lP0EAAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDOCPavY1rxt3KqbShwIBEIA7YfOFpCfr3jC3AAWsk3vcGISRJppzjFqibp4IeMiS4nNa7YECYrzTCQSFK2P0RGC%2BtpdrewCCNOEeXM4AB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgHLwl2ASsMgrSy%2FBGywKDxjAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMg25rwSUzSn34ZLHKAgEQgDtI%2BWdJDv5brei4ci8zApQ6ThRD0dMHsbvLsdAy1LAVjhDDCYpbWYDcVV9F5mRX5Zzhd2aLRPxTg9pRwQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAeEansp1eS%2F70EHTZyoCQjgAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAy1ab07XG4lPLEg2zUCARCAOx7bE4wpEmdMbKxLEPnSPm4emhbCz9URHFcjYgemxVSiZNbVrug%2BxAD1mZ5sAdxLTFlB42DLyePqBKEwAgAAAAAMAAAQAAAAAAAAAAAAAAAAAMO6tziw0lkGQXj9ZZkhgwP%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADIeNBmNk2LhzF3HsPwU5SejOecmk5%2FdGi5vMdwIxie3DXR1uR0s%2BfJP%2BSIWkTFtAMW8eCAeE2dQJAFLaEvFI8bfZk8%3D&product=confluence&product=jira";
  if (Object.hasOwn(contentDocs, screen)) {
    const doc = contentDocs[screen]!;
    const mdPath = path.join(process.cwd(), "content", doc.file);
    const md = fs.existsSync(mdPath)
      ? fs.readFileSync(mdPath, "utf8")
      : `# ${doc.title}\n\nFor help with Evyplex setup, evidence chains, or snapshots, email martinsngene9@gmail.com.`;
    return (
      <main
        data-screen={screen}
        style={{ minHeight: "100vh", background: "#f7f8f9", padding: "32px 20px 80px" }}
      >
        <div style={{ maxWidth: 820, margin: "0 auto", background: "#ffffff", borderRadius: 12, border: "1px solid #dcdfe4", padding: "36px 40px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, paddingBottom: 16, borderBottom: "1px solid #ebecf0" }}>
            <Link href="/" style={{ color: "#1868db", textDecoration: "none", fontWeight: 700, fontSize: 14 }}>
              ← Evyplex
            </Link>
            <div style={{ display: "flex", gap: 16, fontSize: 13 }}>
              <Link href="/docs" style={{ color: "#44546f", textDecoration: "none" }}>Docs</Link>
              <Link href="/security" style={{ color: "#44546f", textDecoration: "none" }}>Security</Link>
              <Link href="/privacy" style={{ color: "#44546f", textDecoration: "none" }}>Privacy</Link>
              <Link href="/eula" style={{ color: "#44546f", textDecoration: "none" }}>EULA</Link>
              <Link href="/disclaimer" style={{ color: "#44546f", textDecoration: "none" }}>Disclaimer</Link>
            </div>
          </div>
          {renderMarkdownBlocks(md)}
        </div>
      </main>
    );
  }
  if (!Object.hasOwn(pages, screen)) notFound();
  const View = pages[screen as keyof typeof pages];
  return (
    <main data-screen={screen}>
      <div
        role="banner"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          padding: "8px 20px",
          background: "#101214",
          color: "#f1f2f4",
          fontSize: 12,
          borderBottom: "1px solid #2c333a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              background: "#1868db",
              color: "#ffffff",
              fontWeight: 700,
              fontSize: 10,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "2px 7px",
              borderRadius: 999,
            }}
          >
            Demo
          </span>
          <span>
            Interactive demo preview with sample Lumen Pay data.
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Link href="/" style={{ color: "#b6c2cf", textDecoration: "none", fontWeight: 600 }}>
            ← Back to site
          </Link>
          <a
            href={installUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#1868db",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 700,
              padding: "4px 10px",
              borderRadius: 4,
            }}
          >
            Install Evyplex ↗
          </a>
        </div>
      </div>
      <View />
    </main>
  );
}
