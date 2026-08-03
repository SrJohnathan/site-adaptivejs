import { DocsCodeBlock } from "../components/DocsCodeBlock.js";
import { DocsLayout } from "../components/DocsLayout.js";
import { DocsSection } from "../components/DocsSection.js";
import { useSiteI18n } from "../i18n.js";

const folderCode = `my-app/
  language/
    en/
      common.json
      docs/
        get-start.json
    pt-br/
      common.json
      docs/
        get-start.json`;

const installCode = `npm install @adaptive-js/i18n`;

const loadCode = `import { createI18n, getBrowserLanguage } from "@adaptive-js/i18n";
import { loadLanguage } from "@adaptive-js/i18n/loader";

const browserLocale = getBrowserLanguage();

const { I18nProvider, useI18n } = createI18n({
  messages: {
    en: loadLanguage("en"),
    "pt-br": loadLanguage("pt-br")
  },
  locale: browserLocale.startsWith("pt") ? "pt-br" : "en",
  fallbackLocale: "en"
});`;

const htmlLangCode = `import { getHtmlLanguage, setHtmlLanguage, useHtmlLanguage } from "@adaptive-js/i18n";

setHtmlLanguage("pt-br");

useHtmlLanguage(i18n.locale);`;

function I18nContent() {
  const { t } = useSiteI18n();

  return (
    <>
      <DocsSection
        id="overview"
        title={t("docs.i18n.sections.overview.title")}
        description={t("docs.i18n.sections.overview.description")}
      />

      <DocsSection
        id="install-from-npm"
        title={t("docs.i18n.sections.install.title")}
        description={t("docs.i18n.sections.install.description")}
      >
        <DocsCodeBlock language="bash" code={installCode} />
      </DocsSection>

      <DocsSection
        id="folder-structure"
        title={t("docs.i18n.sections.folder.title")}
        description={t("docs.i18n.sections.folder.description")}
      >
        <DocsCodeBlock language="txt" code={folderCode} />
      </DocsSection>

      <DocsSection
        id="load-language"
        title={t("docs.i18n.sections.loading.title")}
        description={t("docs.i18n.sections.loading.description")}
      >
        <DocsCodeBlock language="tsx" code={loadCode} />
      </DocsSection>

      <DocsSection
        id="runtime-defaults"
        title={t("docs.i18n.sections.runtime.title")}
        description={t("docs.i18n.sections.runtime.description")}
      >
        <DocsCodeBlock language="tsx" code={htmlLangCode} />
      </DocsSection>

      <DocsSection
        id="production"
        title={t("docs.i18n.sections.production.title")}
        description={t("docs.i18n.sections.production.description")}
      />
    </>
  );
}

export default function I18nPage() {
  return (
    <DocsLayout
      eyebrow="i18n"
      pageKey="i18n"
      title=""
      description=""
      signalVariant="linear"
    >
      <I18nContent />
    </DocsLayout>
  );
}
