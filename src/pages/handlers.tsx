import { DocsCodeBlock } from "../components/DocsCodeBlock.js";
import { DocsLayout } from "../components/DocsLayout.js";
import { DocsSection } from "../components/DocsSection.js";
import { useSiteI18n } from "../i18n.js";

const basicHandlerCode = `'hydrate'

import { createHandler, useHandler } from "@adaptive-js/web";

export function SaveButton() {
  const notifySaved = useHandler<{ id: string }>("document:saved");

  return (
    <button onClick={() => notifySaved({ id: "doc-1" })}>
      Save
    </button>
  );
}

export function SaveToast() {
  createHandler<{ id: string }>("document:saved", (payload) => {
    console.log("Document saved:", payload?.id);
  });

  return <p>Waiting for save...</p>;
}`;

const scopedCode = `'hydrate'

import { createHandler, useReactive } from "@adaptive-js/web";

export function NotificationsPanel() {
  const [lastMessage, setLastMessage] = useReactive("Nothing yet");

  createHandler<{ message: string }>("notify", (payload) => {
    setLastMessage(payload?.message ?? "No message");
  });

  return <p>{() => lastMessage()}</p>;
}`;

const payloadCode = `type DialogPayload = {
  title: string;
  description?: string;
};

const openDialog = useHandler<DialogPayload>("dialog:open");

openDialog({
  title: "Delete item",
  description: "This action cannot be undone."
});`;

const guidelineCode = `// good: clear and stable ids
createHandler("cart:item-added", callback);
const notifyItemAdded = useHandler("cart:item-added");

// avoid: ids that are too generic
createHandler("click", callback);
createHandler("update", callback);`;

function HandlersContent() {
  const { t } = useSiteI18n();

  return (
    <>
      <DocsSection
        id="publish-and-listen"
        title={t("docs.handlers.sections.publishListen.title")}
        description={t("docs.handlers.sections.publishListen.description")}
      >
        <DocsCodeBlock language="tsx" code={basicHandlerCode} />
      </DocsSection>

      <DocsSection
        id="local-state"
        title={t("docs.handlers.sections.localState.title")}
        description={t("docs.handlers.sections.localState.description")}
      >
        <DocsCodeBlock language="tsx" code={scopedCode} />
      </DocsSection>

      <DocsSection
        id="typed-payload"
        title={t("docs.handlers.sections.typedPayload.title")}
        description={t("docs.handlers.sections.typedPayload.description")}
      >
        <DocsCodeBlock language="tsx" code={payloadCode} />
      </DocsSection>

      <DocsSection
        id="id-convention"
        title={t("docs.handlers.sections.ids.title")}
        description={t("docs.handlers.sections.ids.description")}
      >
        <DocsCodeBlock language="tsx" code={guidelineCode} />
      </DocsSection>

      <section className="grid gap-5 lg:grid-cols-2">
        <article className="site-panel rounded-[1.5rem] border p-6">
          <h3 className="text-xl font-bold">{t("docs.handlers.cards.whenUse.title")}</h3>
          <p className="site-muted mt-3 leading-7">
            {t("docs.handlers.cards.whenUse.description")}
          </p>
        </article>
        <article className="site-panel rounded-[1.5rem] border p-6">
          <h3 className="text-xl font-bold">{t("docs.handlers.cards.whenAvoid.title")}</h3>
          <p className="site-muted mt-3 leading-7">
            {t("docs.handlers.cards.whenAvoid.description")}
          </p>
        </article>
      </section>
    </>
  );
}

export default function HandlersPage() {
  return (
    <DocsLayout
      eyebrow="Handlers"
      pageKey="handlers"
      title=""
      description=""
      signalVariant="steps"
    >
      <HandlersContent />
    </DocsLayout>
  );
}
