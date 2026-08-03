import { AnimatedIconsDialogDemo } from "../components/AnimatedIconsDialogDemo.js";
import { DocsCodeBlock } from "../components/DocsCodeBlock.js";
import { DocsLayout } from "../components/DocsLayout.js";
import { DocsSection } from "../components/DocsSection.js";
import { useSiteI18n } from "../i18n.js";

const installCode = `npm install @adaptive-js/lucide-animation-icons`;

const usageCode = `'hydrate';

import { MoonIcon, SunIcon, LogInIcon } from "@adaptive-js/lucide-animation-icons";

export function HeaderActions() {
  return (
    <div className="flex items-center gap-3">
      <button className="site-theme-button">
        {() => <SunIcon size={20} />}
      </button>

      <a href="https://github.com/antonioweb/adaptivejs" className="site-header-action">
        <LogInIcon size={16} />
        [ github ]
      </a>
    </div>
  );
}`;

const generationCode = `npm run convert

# source:
# D:/projetos/tmp-icons-converter/icons
#
# output:
# extension/lucide-animation-icons/src/generated`;

function AnimatedIconsContent() {
  const { t } = useSiteI18n();

  return (
    <>
      <DocsSection
        id="overview"
        title={t("docs.animated-icons.sections.overview.title")}
        description={t("docs.animated-icons.sections.overview.description")}
      />

      <DocsSection
        id="install"
        title={t("docs.animated-icons.sections.install.title")}
        description={t("docs.animated-icons.sections.install.description")}
      >
        <DocsCodeBlock language="bash" code={installCode} />
      </DocsSection>

      <DocsSection
        id="usage"
        title={t("docs.animated-icons.sections.usage.title")}
        description={t("docs.animated-icons.sections.usage.description")}
      >
        <div className="mb-6">
          <AnimatedIconsDialogDemo
            openLabel={t("docs.animated-icons.dialog.open")}
            closeLabel={t("docs.animated-icons.dialog.close")}
            searchPlaceholder={t("docs.animated-icons.dialog.searchPlaceholder")}
            selectedLabel={t("docs.animated-icons.dialog.selected")}
            resultsLabel={t("docs.animated-icons.dialog.results")}
            emptyLabel={t("docs.animated-icons.dialog.empty")}
          />
        </div>
        <DocsCodeBlock language="tsx" code={usageCode} />
      </DocsSection>

      <DocsSection
        id="conversion"
        title={t("docs.animated-icons.sections.conversion.title")}
        description={t("docs.animated-icons.sections.conversion.description")}
      >
        <DocsCodeBlock language="bash" code={generationCode} />
      </DocsSection>

      <DocsSection
        id="manual-icons"
        title={t("docs.animated-icons.sections.manual.title")}
        description={t("docs.animated-icons.sections.manual.description")}
      />
    </>
  );
}

export default function AnimatedIconsPage() {
  return (
    <DocsLayout
      eyebrow="animated icons"
      pageKey="animated-icons"
      title=""
      description=""
      signalVariant="impact"
    >
      <AnimatedIconsContent />
    </DocsLayout>
  );
}
