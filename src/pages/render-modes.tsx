import { DocsLayout } from "../components/DocsLayout.js";
import { DocsSection } from "../components/DocsSection.js";
import { useSiteI18n } from "../i18n.js";

function RenderModesContent() {
  const { t } = useSiteI18n();

  return (
    <>
      <DocsSection
        id="overview"
        title={t("docs.render-modes.sections.overview.title")}
        description={t("docs.render-modes.sections.overview.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.overview.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.overview.paragraph2")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="server"
        title={t("docs.render-modes.sections.server.title")}
        description={t("docs.render-modes.sections.server.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.server.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.server.paragraph2")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.server.paragraph3")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="hydrate"
        title={t("docs.render-modes.sections.hydrate.title")}
        description={t("docs.render-modes.sections.hydrate.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.hydrate.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.hydrate.paragraph2")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="client"
        title={t("docs.render-modes.sections.client.title")}
        description={t("docs.render-modes.sections.client.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.client.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.client.paragraph2")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="children"
        title={t("docs.render-modes.sections.combinations.title")}
        description={t("docs.render-modes.sections.combinations.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.combinations.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.combinations.paragraph2")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="practical-rule"
        title={t("docs.render-modes.sections.practical-rule.title")}
        description={t("docs.render-modes.sections.practical-rule.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.practical-rule.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.render-modes.sections.practical-rule.paragraph2")}
          </p>
        </div>
      </DocsSection>
    </>
  );
}

export default function RenderModesPage() {
  return (
    <DocsLayout
      eyebrow="Render Modes"
      pageKey="render-modes"
      title=""
      description=""
      signalVariant="fade"
    >
      <RenderModesContent />
    </DocsLayout>
  );
}
