import { SiteHeader } from "./SiteHeader.js";
import { SignalRail } from "./SignalRail.js";
import { SiteI18nProvider } from "../i18n.js";
import { useSiteI18n } from "../i18n.js";

type DocsLayoutProps = {
  title: string;
  eyebrow: string;
  description: string;
  pageKey: "get-start" | "render-modes" | "reactivity" | "context-api" | "handlers" | "i18n" | "animated-icons";
  signalVariant?: "linear" | "impact" | "pulse" | "steps" | "fade";
  children?: any;
};

function DocsShell(props: Omit<DocsLayoutProps, "title" | "description">) {
  const { t } = useSiteI18n();

  const pages = [
    { key: "get-start", href: "/get-start", label: t("common.site.nav.getStart") },
    { key: "render-modes", href: "/render-modes", label: t("common.site.nav.renderModes") },
    { key: "reactivity", href: "/reactivity", label: t("common.site.nav.reactivity") },
    { key: "context-api", href: "/context-api", label: t("common.site.nav.contextApi") },
    { key: "handlers", href: "/handlers", label: t("common.site.nav.handlers") }
  ] as const;

  const extensions = [
    { key: "i18n", href: "/i18n", label: t("common.site.nav.i18n") },
    { key: "animated-icons", href: "/animated-icons", label: t("common.site.nav.animatedIcons") }
  ] as const;

  return (
    <main className="min-h-screen bg-[var(--site-bg)] text-[var(--site-text)] transition-colors">
      <SiteHeader />
      <section className="border-b border-[color:var(--site-border)]">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:py-14">
          <div className="site-terminal-frame grid gap-8 p-6 lg:p-8">
            <SignalRail
              direction="horizontal"
              variant={props.signalVariant}
              speed={1}
              withBackground={false}
              className="site-doc-signal"
            />

            <div className="flex flex-col gap-4 border-b border-[color:var(--site-border)] pb-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.28em]">
                <span className="site-kicker">$ docs/{props.eyebrow.toLowerCase().replace(/\s+/g, "-")}</span>
                <span className="site-terminal-dot" />
                <span className="site-muted-2">adaptive runtime online</span>
              </div>
              <div className="site-muted-2 text-[11px] uppercase tracking-[0.28em]">
                structure stable / visual terminal
              </div>
            </div>

            <span className="site-chip w-fit">{props.eyebrow}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[250px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="site-docs-sidebar sticky top-28 grid gap-3">
              <span className="site-aside-label">pages</span>
              <nav className="grid gap-2">
                {pages.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    aria-current={item.key === props.pageKey ? "page" : undefined}
                    className={`site-docs-nav-link ${item.key === props.pageKey ? "site-docs-nav-link-active" : ""}`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="grid gap-2 pt-4">
                <span className="site-aside-label">extensions</span>
                <nav className="grid gap-2">
                  {extensions.map((item) => (
                    <a
                      key={item.key}
                      href={item.href}
                      aria-current={item.key === props.pageKey ? "page" : undefined}
                      className={`site-docs-nav-link site-docs-nav-link-child ${item.key === props.pageKey ? "site-docs-nav-link-active" : ""}`}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          <div className="grid gap-8">
            {props.children}
          </div>
        </div>
      </section>
    </main>
  );
}

export function DocsLayout({
  eyebrow,
  pageKey,
  signalVariant = "linear",
  children,
}: DocsLayoutProps) {
  return SiteI18nProvider({
    children: <DocsShell eyebrow={eyebrow} pageKey={pageKey} signalVariant={signalVariant} children={children} />
  });
}
