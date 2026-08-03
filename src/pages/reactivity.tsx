import { DocsCodeBlock } from "../components/DocsCodeBlock.js";
import { DocsLayout } from "../components/DocsLayout.js";
import { DocsSection } from "../components/DocsSection.js";
import { useSiteI18n } from "../i18n.js";

const basicSignalCode = `import { useReactive } from "@adaptive-js/web";

export function Counter() {
  const [count, setCount] = useReactive(0);

  return (
    <div className="grid gap-3">
      <strong>{() => count()}</strong>
      <button onClick={() => setCount((value) => value + 1)}>
        Increment
      </button>
    </div>
  );
}`;

const inputCode = `import { useReactive } from "@adaptive-js/web";

export function SearchBox() {
  const [query, setQuery] = useReactive("");

  return (
    <div className="grid gap-3">
      <input
        value={() => query()}
        onInput={(event) => setQuery(event.currentTarget.value)}
      />

      <p>Searching for: {() => query()}</p>
    </div>
  );
}`;

const dynamicPropCode = `const [isDark, setIsDark] = useReactive(false);

<button
  aria-label={() => isDark() ? "Enable light mode" : "Enable dark mode"}
  className={() => isDark() ? "bg-slate-950 text-white" : "bg-white text-slate-950"}
  onClick={() => setIsDark((value) => !value)}
>
  {() => isDark() ? "Dark" : "Light"}
</button>`;

const inactiveTrackingCode = `export function ChatShell() {
  const [selectedId, setSelectedId] = useReactive("");

  return (
    <ChatSidebar
      chats={chats}
      selectedId={selectedId()}
      onSelect={setSelectedId}
    />
  );
}

function ChatSidebar(props: {
  chats: ChatPreview[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <ListVirtual
      items={props.chats}
      item={(chat) => (
        <SidebarRow
          chat={chat}
          selected={chat.id === props.selectedId}
          onSelect={() => props.onSelect(chat.id)}
        />
      )}
    />
  );
}`;

const activeTrackingCode = `export function ChatShell() {
  const [selectedId, setSelectedId] = useReactive("");

  return (
    <ChatSidebar
      chats={chats}
      selectedId={selectedId}
      onSelect={setSelectedId}
    />
  );
}

function ChatSidebar(props: {
  chats: ChatPreview[];
  selectedId: () => string;
  onSelect: (id: string) => void;
}) {
  return (
    <ListVirtual
      items={props.chats}
      item={(chat) => (
        <SidebarRow
          chat={chat}
          selected={chat.id === props.selectedId()}
          onSelect={() => props.onSelect(chat.id)}
        />
      )}
    />
  );
}`;

const effectDepCode = `import { useEffectDep, useReactive } from "@adaptive-js/web";

export function SearchBox() {
  const [query, setQuery] = useReactive("");

  useEffectDep(() => {
    console.log("Searching for:", query());
  }, [query]);

  return (
    <input
      value={() => query()}
      onInput={(event) => setQuery(event.currentTarget.value)}
    />
  );
}`;

const domEffectCode = `import { useDOMEffect } from "@adaptive-js/web";

export function AppBoot() {
  useDOMEffect(() => {
    console.log("Document ready:", document.readyState);
  });

  return <div>Booting runtime...</div>;
}`;

const clientEffectCode = `import { useClientEffect, useReactive } from "@adaptive-js/web";

export function ThemeSync() {
  const [theme, setTheme] = useReactive("light");

  useClientEffect(() => {
    localStorage.setItem("theme", theme());
  }, [theme]);

  return (
    <button onClick={() => setTheme((value) => value === "light" ? "dark" : "light")}>
      {() => theme()}
    </button>
  );
}`;

const batchCode = `import { batch, useReactive } from "@adaptive-js/web";

export function ProfilePanel() {
  const [name, setName] = useReactive("Antonio");
  const [role, setRole] = useReactive("Builder");

  function applyPreset() {
    batch(() => {
      setName("AdaptiveJS");
      setRole("Framework");
    });
  }

  return <button onClick={applyPreset}>Apply preset</button>;
}`;

const memoCode = `import { useMemo, useReactive } from "@adaptive-js/web";

export function InvoiceSummary() {
  const [price, setPrice] = useReactive(120);
  const [tax, setTax] = useReactive(0.17);

  const total = useMemo(() => price() + price() * tax(), [price, tax]);

  return <strong>{() => total()}</strong>;
}`;

const badSelfSubscriptionCode = `useLayoutEffect(() => {
  const viewport = viewportRef.current;
  if (!viewport) return;

  const nextHeight = viewport.clientHeight;
  const nextScrollTop = viewport.scrollTop;

  if (state.viewportHeight[0]() !== nextHeight) {
    state.viewportHeight[1](nextHeight);
  }

  if (state.scrollTop[0]() !== nextScrollTop) {
    state.scrollTop[1](nextScrollTop);
  }
});`;

const safeSelfSubscriptionCode = `useLayoutEffect(() => {
  const viewport = viewportRef.current;
  if (!viewport) return;

  state.viewportHeight[1](viewport.clientHeight);
  state.scrollTop[1](viewport.scrollTop);
});`;

const componentPropCode = `function IconButton(props: {
  ariaLabel: () => string;
  children?: any;
}) {
  return (
    <button aria-label={props.ariaLabel}>
      {props.children}
    </button>
  );
}

const [isDark, setIsDark] = useReactive(false);

<IconButton ariaLabel={() => isDark() ? "Enable light mode" : "Enable dark mode"}>
  {() => isDark() ? <SunIcon /> : <MoonIcon />}
</IconButton>`;

const badComponentPropCode = `function IconButton(props: { ariaLabel: () => string }) {
  const label = props.ariaLabel();

  return <button aria-label={label}>...</button>;
}`;

function ReactivityContent() {
  const { t } = useSiteI18n();

  return (
    <>
      <DocsSection
        id="basic-signal"
        title={t("docs.reactivity.sections.basicSignal.title")}
        description={t("docs.reactivity.sections.basicSignal.description")}
      >
        <DocsCodeBlock language="tsx" code={basicSignalCode} />
      </DocsSection>

      <DocsSection
        id="text-and-input"
        title={t("docs.reactivity.sections.textAndInput.title")}
        description={t("docs.reactivity.sections.textAndInput.description")}
      >
        <DocsCodeBlock language="tsx" code={inputCode} />
      </DocsSection>

      <DocsSection
        id="dynamic-props"
        title={t("docs.reactivity.sections.dynamicProps.title")}
        description={t("docs.reactivity.sections.dynamicProps.description")}
      >
        <DocsCodeBlock language="tsx" code={dynamicPropCode} />
      </DocsSection>

      <DocsSection
        id="tracking-boundary"
        title={t("docs.reactivity.sections.trackingBoundary.title")}
        description={t("docs.reactivity.sections.trackingBoundary.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.reactivity.sections.trackingBoundary.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.reactivity.sections.trackingBoundary.paragraph2")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.reactivity.sections.trackingBoundary.paragraph3")}
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="grid gap-3">
            <h3 className="text-lg font-bold">{t("docs.reactivity.sections.trackingBoundary.inactiveTitle")}</h3>
            <DocsCodeBlock language="tsx" code={inactiveTrackingCode} />
          </div>

          <div className="grid gap-3">
            <h3 className="text-lg font-bold">{t("docs.reactivity.sections.trackingBoundary.activeTitle")}</h3>
            <DocsCodeBlock language="tsx" code={activeTrackingCode} />
          </div>
        </div>
      </DocsSection>

      <DocsSection
        id="reactive-utilities"
        title={t("docs.reactivity.sections.reactiveUtilities.title")}
        description={t("docs.reactivity.sections.reactiveUtilities.description")}
      >
        <div className="grid gap-6">
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.reactivity.sections.reactiveUtilities.paragraph1")}
          </p>
          <p className="site-muted max-w-4xl text-base leading-8">
            {t("docs.reactivity.sections.reactiveUtilities.paragraph2")}
          </p>
        </div>

        <div className="grid gap-6">
          <div className="grid gap-3">
            <h3 className="text-lg font-bold">{t("docs.reactivity.sections.reactiveUtilities.effectDepTitle")}</h3>
            <DocsCodeBlock language="tsx" code={effectDepCode} />
          </div>

          <div className="grid gap-3">
            <h3 className="text-lg font-bold">{t("docs.reactivity.sections.reactiveUtilities.domEffectTitle")}</h3>
            <DocsCodeBlock language="tsx" code={domEffectCode} />
          </div>

          <div className="grid gap-3">
            <h3 className="text-lg font-bold">{t("docs.reactivity.sections.reactiveUtilities.clientEffectTitle")}</h3>
            <DocsCodeBlock language="tsx" code={clientEffectCode} />
          </div>

          <div className="grid gap-3 xl:grid-cols-2">
            <div className="grid gap-3">
              <h3 className="text-lg font-bold">{t("docs.reactivity.sections.reactiveUtilities.batchTitle")}</h3>
              <DocsCodeBlock language="tsx" code={batchCode} />
            </div>

            <div className="grid gap-3">
              <h3 className="text-lg font-bold">{t("docs.reactivity.sections.reactiveUtilities.memoTitle")}</h3>
              <DocsCodeBlock language="tsx" code={memoCode} />
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <div className="grid gap-3">
              <h3 className="text-lg font-bold">{t("docs.reactivity.sections.reactiveUtilities.loopBadTitle")}</h3>
              <p className="site-muted max-w-3xl text-base leading-8">
                {t("docs.reactivity.sections.reactiveUtilities.loopBadDescription")}
              </p>
              <DocsCodeBlock language="tsx" code={badSelfSubscriptionCode} />
            </div>

            <div className="grid gap-3">
              <h3 className="text-lg font-bold">{t("docs.reactivity.sections.reactiveUtilities.loopGoodTitle")}</h3>
              <p className="site-muted max-w-3xl text-base leading-8">
                {t("docs.reactivity.sections.reactiveUtilities.loopGoodDescription")}
              </p>
              <DocsCodeBlock language="tsx" code={safeSelfSubscriptionCode} />
            </div>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        id="component-props"
        title={t("docs.reactivity.sections.componentProps.title")}
        description={t("docs.reactivity.sections.componentProps.description")}
      >
        <DocsCodeBlock language="tsx" code={componentPropCode} />
        <DocsCodeBlock language="tsx" code={badComponentPropCode} />
      </DocsSection>

      <section className="grid gap-5 lg:grid-cols-2">
        <article className="site-panel rounded-[1.5rem] border p-6">
          <h3 className="text-xl font-bold">{t("docs.reactivity.cards.recommended.title")}</h3>
          <p className="site-muted mt-3 leading-7">
            {t("docs.reactivity.cards.recommended.description")}
          </p>
        </article>
        <article className="site-panel rounded-[1.5rem] border p-6">
          <h3 className="text-xl font-bold">{t("docs.reactivity.cards.avoid.title")}</h3>
          <p className="site-muted mt-3 leading-7">
            {t("docs.reactivity.cards.avoid.description")}
          </p>
        </article>
      </section>

      <section className="site-panel-strong rounded-[1.5rem] border p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid gap-2">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300">
              {t("docs.reactivity.next.label")}
            </span>
            <div>
              <h3 className="text-2xl font-bold">{t("docs.reactivity.next.title")}</h3>
              <p className="site-muted mt-2 leading-7">
                {t("docs.reactivity.next.description")}
              </p>
            </div>
          </div>

          <a
            href="/context-api"
            className="inline-flex w-fit items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-[var(--site-text)] transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-[var(--site-brand)]"
          >
            {t("docs.reactivity.next.action")}
          </a>
        </div>
      </section>
    </>
  );
}

export default function ReactivityPage() {
  return (
    <DocsLayout
      eyebrow="Reactivity"
      pageKey="reactivity"
      title=""
      description=""
      signalVariant="pulse"
    >
      <ReactivityContent />
    </DocsLayout>
  );
}
