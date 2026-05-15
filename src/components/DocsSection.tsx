type DocsSectionProps = {
  id?: string;
  title: string;
  description?: string;
  children?: any;
};

export function DocsSection({ id, title, description, children }: DocsSectionProps) {
  return (
    <section id={id} className="grid scroll-mt-28 gap-5 border-t border-[color:var(--site-border)] pt-8">
      <div className="grid gap-3">
        <span className="site-aside-label">section</span>
        <h2 className="text-3xl font-bold tracking-tight text-[var(--site-text)]">{title}</h2>
        {description ? (
          <p className="site-muted max-w-3xl text-base leading-8">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
