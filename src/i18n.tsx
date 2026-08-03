import { createI18n, normalizeLocale } from "@adaptive-js/i18n";
import { loadProjectLanguages } from "@adaptive-js/i18n/loader";

export type SiteLocale = "en" | "pt-br";

const DEFAULT_SITE_LOCALE: SiteLocale = "pt-br";
const SUPPORTED_SITE_LOCALES: SiteLocale[] = ["en", "pt-br"];

function resolveSiteLocale(locale: string | null | undefined): SiteLocale {
  const normalized = normalizeLocale(locale, DEFAULT_SITE_LOCALE);

  if (normalized.startsWith("pt")) {
    return "pt-br";
  }

  if (SUPPORTED_SITE_LOCALES.includes(normalized as SiteLocale)) {
    return normalized as SiteLocale;
  }

  return "en";
}

const messages = loadProjectLanguages<SiteLocale>();

const i18n = createI18n<SiteLocale>({
  locale: DEFAULT_SITE_LOCALE,
  fallbackLocale: "en",
  messages
});

export function SiteI18nProvider(props: { locale?: string; children?: any }): any {
  return i18n.I18nProvider({
    locale: resolveSiteLocale(props.locale),
    fallbackLocale: "en",
    children: props.children
  });
}

export function useSiteI18n() {
  return i18n.useI18n();
}

export { resolveSiteLocale, DEFAULT_SITE_LOCALE };
