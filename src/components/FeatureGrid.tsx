type Feature = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
};

const features: Feature[] = [
  {
    eyebrow: "Guide",
    title: "Get Start",
    description:
      "Scaffold, dependency.ts, styles.css oficial e a primeira ilha com hydrate logo no início do projeto.",
    href: "/get-start",
  },
  {
    eyebrow: "Reactivity",
    title: "useReactive",
    description:
      "Signals explícitos, texto reativo, props dinâmicas e o contrato certo para componentes criados.",
    href: "/reactivity",
  },
  {
    eyebrow: "Context",
    title: "Context API",
    description:
      "Compartilhe estado e ações por domínio sem cair em prop drilling por toda a árvore.",
    href: "/context-api",
  },
  {
    eyebrow: "Handlers",
    title: "Callbacks entre componentes",
    description:
      "Use ids semânticos, payload tipado e escopos limpos para coordenar UI desacoplada entre ilhas.",
    href: "/handlers",
  },
];

export function FeatureGrid() {
  return (
    <section id="guide" className="mx-auto max-w-7xl px-6 py-16">
      <div className="site-terminal-frame grid gap-4 p-6 lg:p-8">
        <div className="flex flex-col gap-3 border-b border-[color:var(--site-border)] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="grid gap-2">
            <span className="site-kicker">$ ls docs/</span>
            <h2 className="text-4xl font-black tracking-tight">
              Uma documentação que parece produto técnico, não vitrine genérica.
            </h2>
          </div>
          <p className="site-muted max-w-2xl text-sm leading-7">
            A estrutura continua simples, mas a leitura agora fica mais próxima de terminal, painel de runtime e documentação de ferramenta de engenharia.
          </p>
        </div>

        <div className="grid">
          {features.map((feature, index) => (
            <a
              key={feature.title}
              href={feature.href}
              className={`grid gap-3 border-b border-[color:var(--site-border)] px-1 py-6 transition hover:bg-[color:var(--site-surface-muted)] ${index === 0 ? "border-t" : ""}`}
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                <div className="grid gap-2">
                  <span className="site-aside-label">{feature.eyebrow}</span>
                  <h3 className="text-2xl font-bold text-[var(--site-text)]">{feature.title}</h3>
                  <p className="site-muted max-w-3xl text-sm leading-7">{feature.description}</p>
                </div>
                <span className="site-header-action">[ open ]</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
