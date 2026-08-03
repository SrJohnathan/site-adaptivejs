import { LogInIcon } from "@adaptive-js/lucide-animation-icons";
import { ThemeController } from "./ThemeController.js";
import { useSiteI18n } from "../i18n.js";

type NavLink = {
  label: string;
  href: string;
};

export function SiteHeader() {
  const { t } = useSiteI18n();

  const links: NavLink[] = [
    { label: t("common.site.nav.home"), href: "/" },
    { label: t("common.site.nav.getStart"), href: "/get-start" },
    { label: t("common.site.nav.reactivity"), href: "/reactivity" },
    { label: t("common.site.nav.contextApi"), href: "/context-api" },
    { label: t("common.site.nav.handlers"), href: "/handlers" },
    { label: t("common.site.nav.github"), href: "https://github.com/antonioweb/adaptivejs" },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-[color:var(--site-border)] bg-[color:var(--site-bg)]/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="/" className="flex items-center gap-3 text-[var(--site-text)]">
          <img
            src="/avatar.png"
            alt="AdaptiveJS avatar"
            className="h-10 w-10 rounded-full border border-cyan-400/30 bg-slate-900 object-cover"
          />
          <div className="grid">
            <span className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300">
              {t("common.site.brand.command")}
            </span>
            <span className="site-muted-2 text-[11px] uppercase tracking-[0.22em]">{t("common.site.brand.tagline")}</span>
          </div>
        </a>

        <nav className="site-muted hidden items-center gap-6 text-[11px] font-medium uppercase tracking-[0.24em] lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-b border-transparent pb-1 transition hover:border-[color:var(--site-brand)] hover:text-[var(--site-text)]"
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeController />
          <a
            href="https://github.com/antonioweb/adaptivejs"
            target="_blank"
            rel="noreferrer"
            className="site-header-action flex items-center gap-2"
          >
            <LogInIcon size={16} animateOnHover={true} />
            {t("common.site.actions.github")}
          </a>
        </div>
      </div>
    </header>
  );
}
