import { DocsCodeBlock } from "./DocsCodeBlock.js";
import { SignalColumns } from "./SignalColumns.js";

const handlersSnippet = `'hydrate'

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
    console.log(payload?.id);
  });

  return <p>waiting...</p>;
}`;

export function HeroSection() {
  return (
    <section className="relative border-b border-[color:var(--site-border)]">
      <div className="w-full px-10 py-10 lg:py-14">
        <div className="site-terminal-frame grid gap-10 p-4 lg:p-5">
          <div className="flex flex-col gap-4 border-b border-[color:var(--site-border)] pb-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.28em]">
              <span className="site-kicker">$ whoami</span>
              <span className="site-terminal-dot" />
              <span className="site-muted-2">adaptivejs / docs / runtime</span>
            </div>
            <div className="site-muted-2 text-[11px] uppercase tracking-[0.28em]">
              terminal ui / current palette
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
            <div className="grid gap-8">
              <div className="grid gap-5">
                <div className="grid gap-4">
                  <p className="site-kicker">root@adaptive:~$ cat framework.txt</p>
                  <h1 className="max-w-5xl text-xl font-black tracking-tight sm:text-2xl lg:text-4xl">
                    Framework, runtime e componentes com a mesma direção técnica.
                  </h1>
                  <p className="site-muted max-w-3xl text-sm leading-8">
                    AdaptiveJS junta SSR direto, hydrate real e componentes pensados para escala. A proposta é manter o HTML honesto, o runtime explícito e a experiência de desenvolvimento previsível.
                  </p>
                </div>
              </div>

              <SignalColumns withBackground={false} speed={1} variant="mixed" />
            </div>

            <aside className="grid gap-4 p-5">
              <DocsCodeBlock language="tsx" code={handlersSnippet} />
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
