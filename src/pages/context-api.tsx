import { DocsCodeBlock } from "../components/DocsCodeBlock.js";
import { DocsLayout } from "../components/DocsLayout.js";
import { DocsSection } from "../components/DocsSection.js";
import { useSiteI18n } from "../i18n.js";

const basicContextCode = `import { createContext, useContext, useReactive } from "@adaptive-js/web";

const ThemeContext = createContext<{
  isDark: () => boolean;
  toggle: () => void;
} | null>(null);

export function ThemeProvider(props: { children?: any }) {
  const [isDark, setIsDark] = useReactive(false);

  return (
    <ThemeContext.Provider
      value={{
        isDark,
        toggle: () => setIsDark((value) => !value),
      }}
    >
      {props.children}
    </ThemeContext.Provider>
  );
}

export function ThemeButton() {
  const theme = useContext(ThemeContext);

  if (!theme) {
    throw new Error("ThemeButton must be inside ThemeProvider");
  }

  return (
    <button onClick={theme.toggle}>
      {() => theme.isDark() ? "Dark" : "Light"}
    </button>
  );
}`;

const appCode = `export default function SettingsPage() {
  return (
    <ThemeProvider>
      <main>
        <ThemeButton />
      </main>
    </ThemeProvider>
  );
}`;

const guidelineCode = `type AuthContextValue = {
  user: () => User | null;
  login: (input: Credentials) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);`;

function ContextApiContent() {
  const { t } = useSiteI18n();

  return (
    <>
      <DocsSection
        id="create-context"
        title={t("docs.context-api.sections.create.title")}
        description={t("docs.context-api.sections.create.description")}
      >
        <DocsCodeBlock language="tsx" code={basicContextCode} />
      </DocsSection>

      <DocsSection
        id="apply-provider"
        title={t("docs.context-api.sections.provider.title")}
        description={t("docs.context-api.sections.provider.description")}
      >
        <DocsCodeBlock language="tsx" code={appCode} />
      </DocsSection>

      <DocsSection
        id="recommended-contract"
        title={t("docs.context-api.sections.contract.title")}
        description={t("docs.context-api.sections.contract.description")}
      >
        <DocsCodeBlock language="tsx" code={guidelineCode} />
      </DocsSection>

      <section className="grid gap-5 lg:grid-cols-2">
        <article className="site-panel rounded-[1.5rem] border p-6">
          <h3 className="text-xl font-bold">{t("docs.context-api.cards.whenUse.title")}</h3>
          <p className="site-muted mt-3 leading-7">
            {t("docs.context-api.cards.whenUse.description")}
          </p>
        </article>
        <article className="site-panel rounded-[1.5rem] border p-6">
          <h3 className="text-xl font-bold">{t("docs.context-api.cards.whenAvoid.title")}</h3>
          <p className="site-muted mt-3 leading-7">
            {t("docs.context-api.cards.whenAvoid.description")}
          </p>
        </article>
      </section>

      <section className="site-panel-strong rounded-[1.5rem] border p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300">
              {t("docs.context-api.next.label")}
            </span>
            <div>
              <h3 className="text-2xl font-bold">{t("docs.context-api.next.title")}</h3>
              <p className="site-muted mt-2 leading-7">
                {t("docs.context-api.next.description")}
              </p>
            </div>
          </div>

          <a
            href="/handlers"
            className="inline-flex w-fit items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-[var(--site-text)] transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-[var(--site-brand)]"
          >
            {t("docs.context-api.next.action")}
          </a>
        </div>
      </section>
    </>
  );
}

export default function ContextApiPage() {
  return (
    <DocsLayout
      eyebrow="Context API"
      pageKey="context-api"
      title=""
      description=""
      signalVariant="fade"
    >
      <ContextApiContent />
    </DocsLayout>
  );
}
