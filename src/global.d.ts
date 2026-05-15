declare module "*.css";

declare module "prismjs" {
  export type Grammar = Record<string, unknown>;

  export type TokenContent = string | Token | Array<string | Token>;

  export interface Token {
    type: string;
    content: TokenContent;
    alias?: string | string[];
  }

  export interface PrismStatic {
    languages: Record<string, Grammar | undefined>;
    tokenize(code: string, grammar: Grammar): Array<string | Token>;
  }

  const Prism: PrismStatic;
  export default Prism;
}
