import { DocsCodeBlock } from "../components/DocsCodeBlock.js";
import { DocsLayout } from "../components/DocsLayout.js";
import { DocsSection } from "../components/DocsSection.js";
import { useSiteI18n } from "../i18n.js";

const createAppCode = `npm create adaptive-app@latest my-app
cd my-app
npm install
npm run dev`;

const styleChoiceCode = `# choose one style per project
# tailwind, beer or none
npm create adaptive-app@latest my-app -- --style tailwind`;

const dependencyCode = `// dependency.ts
// put global app dependencies here.
// Example: BeerCSS, global theme, libs with global side effects.

import "beercss";
import "material-dynamic-colors";`;

const pageCode = `export default function HomePage() {
  return (
    <main>
      <h1>AdaptiveJS</h1>
      <p>Direct SSR, real hydrate and DOM-first runtime.</p>
    </main>
  );
}`;

const hydrateCode = `'hydrate'

import { useReactive } from "@adaptive-js/web";

export function CounterIsland() {
  const [count, setCount] = useReactive(0);

  return (
    <button onClick={() => setCount((value) => value + 1)}>
      {() => \`Count: \${count()}\`}
    </button>
  );
}`;

function GetStartContent() {
  const { t } = useSiteI18n();

  return (
    <>
      <DocsSection
        id="what-is-adaptivejs"
        title={t("docs.get-start.sections.whatIs.title")}
        description={t("docs.get-start.sections.whatIs.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.whatIs.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.whatIs.paragraph2")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.whatIs.paragraph3")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="three-macros"
        title={t("docs.get-start.sections.macros.title")}
        description={t("docs.get-start.sections.macros.description")}
      >
        <div className="grid gap-5 lg:grid-cols-3">
          <article className="site-panel rounded-[1.5rem] border p-6">
            <h3 className="text-xl font-bold">{t("docs.get-start.sections.macros.serverTitle")}</h3>
            <p className="site-muted mt-3 leading-7">
              {t("docs.get-start.sections.macros.serverDescription")}
            </p>
          </article>

          <article className="site-panel rounded-[1.5rem] border p-6">
            <h3 className="text-xl font-bold">{t("docs.get-start.sections.macros.hydrateTitle")}</h3>
            <p className="site-muted mt-3 leading-7">
              {t("docs.get-start.sections.macros.hydrateDescription")}
            </p>
          </article>

          <article className="site-panel rounded-[1.5rem] border p-6">
            <h3 className="text-xl font-bold">{t("docs.get-start.sections.macros.clientTitle")}</h3>
            <p className="site-muted mt-3 leading-7">
              {t("docs.get-start.sections.macros.clientDescription")}
            </p>
          </article>
        </div>
      </DocsSection>

      <DocsSection
        id="react-vs-solid"
        title={t("docs.get-start.sections.differences.title")}
        description={t("docs.get-start.sections.differences.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.differences.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.differences.paragraph2")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.differences.paragraph3")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="hydration-method"
        title={t("docs.get-start.sections.hydration.title")}
        description={t("docs.get-start.sections.hydration.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.hydration.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.hydration.paragraph2")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.hydration.paragraph3")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="when-to-use"
        title={t("docs.get-start.sections.whenUse.title")}
        description={t("docs.get-start.sections.whenUse.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.whenUse.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.whenUse.paragraph2")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.whenUse.paragraph3")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="current-state"
        title={t("docs.get-start.sections.state.title")}
        description={t("docs.get-start.sections.state.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.state.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.state.paragraph2")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.get-start.sections.state.paragraph3")}
          </p>
        </div>
      </DocsSection>

      <DocsSection
        id="create-app"
        title={t("docs.get-start.sections.step1.title")}
        description={t("docs.get-start.sections.step1.description")}
      >
        <DocsCodeBlock language="bash" code={createAppCode} />
      </DocsSection>

      <DocsSection
        id="choose-style"
        title={t("docs.get-start.sections.step2.title")}
        description={t("docs.get-start.sections.step2.description")}
      >
        <DocsCodeBlock language="bash" code={styleChoiceCode} />
      </DocsSection>

      <DocsSection
        id="global-dependencies"
        title={t("docs.get-start.sections.step3.title")}
        description={t("docs.get-start.sections.step3.description")}
      >
        <DocsCodeBlock language="ts" code={dependencyCode} />
      </DocsSection>

      <DocsSection
        id="first-page"
        title={t("docs.get-start.sections.step4.title")}
        description={t("docs.get-start.sections.step4.description")}
      >
        <DocsCodeBlock language="tsx" code={pageCode} />
      </DocsSection>

      <DocsSection
        id="first-hydrated-island"
        title={t("docs.get-start.sections.step5.title")}
        description={t("docs.get-start.sections.step5.description")}
      >
        <DocsCodeBlock language="tsx" code={hydrateCode} />
      </DocsSection>
    </>
  );
}

export default function GetStartPage() {
  return (
    <DocsLayout
      eyebrow="Get Start"
      pageKey="get-start"
      title=""
      description=""
      signalVariant="impact"
    >
      <GetStartContent />
    </DocsLayout>
  );
}
