import Prism from "prismjs";
import "prismjs/components/prism-bash.js";
import "prismjs/components/prism-javascript.js";
import "prismjs/components/prism-jsx.js";
import "prismjs/components/prism-json.js";
import "prismjs/components/prism-tsx.js";
import "prismjs/components/prism-typescript.js";

type DocsCodeBlockProps = {
  code: string;
  language?: string;
};

type PrismTokenLike = string | {
  type: string;
  content: PrismTokenContent;
  alias?: string | string[];
};

type PrismTokenContent = PrismTokenLike | PrismTokenLike[];

const languageMap: Record<string, string> = {
  ts: "typescript",
  tsx: "tsx",
  js: "javascript",
  jsx: "jsx",
  bash: "bash",
  sh: "bash",
  json: "json",
  html: "markup",
  xml: "markup"
};

export function DocsCodeBlock({ code, language = "tsx" }: DocsCodeBlockProps) {
  const resolvedLanguage = languageMap[language] ?? language;
  const grammar = Prism.languages[resolvedLanguage];
  const tokens = grammar ? Prism.tokenize(code, grammar) : [code];

  return (
    <div className="site-code-shell overflow-hidden border">
      <div className="flex items-center justify-between border-b border-[color:var(--site-border)] px-5 py-3">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300">
          {language}
        </span>
        <span className="site-muted-2 text-[11px] uppercase tracking-[0.22em]">adaptivejs docs</span>
      </div>
      <pre className={`docs-code-block overflow-x-auto px-5 py-5 text-sm leading-7 language-${language}`}>
        <code className={`language-${language}`}>
          {renderPrismTokens(tokens)}
        </code>
      </pre>
    </div>
  );
}

function renderPrismTokens(tokens: PrismTokenLike[], prefix = "token"): any[] {
  return tokens.map((token, index) => renderPrismToken(token, `${prefix}-${index}`));
}

function renderPrismToken(token: PrismTokenLike, key: string): any {
  if (typeof token === "string") {
    return token;
  }

  const aliases = Array.isArray(token.alias)
    ? token.alias
    : token.alias
      ? [token.alias]
      : [];

  return (
    <span key={key} className={["token", token.type, ...aliases].join(" ")}>
      {renderPrismContent(token.content, key)}
    </span>
  );
}

function renderPrismContent(content: PrismTokenContent, key: string): any {
  if (Array.isArray(content)) {
    return renderPrismTokens(content, `${key}-child`);
  }

  return renderPrismToken(content, `${key}-leaf`);
}
