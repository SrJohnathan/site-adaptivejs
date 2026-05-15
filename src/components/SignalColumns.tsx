import { SignalRail } from "./SignalRail.js";

export type SignalVariant =
  | "linear"
  | "impact"
  | "pulse"
  | "steps"
  | "fade"
  | "mixed";

type SignalColumnDefinition = {
  label: string;
  duration: number;
  delay: number;
  variant?: Exclude<SignalVariant, "mixed">;
};

type SignalColumnsProps = {
  withBackground?: boolean;
  speed?: number;
  variant?: SignalVariant;
  columns?: SignalColumnDefinition[];
};

const defaultColumns: SignalColumnDefinition[] = [
  { label: "runtime", duration: 2.8, delay: 0, variant: "impact" },
  { label: "hydrate", duration: 3.4, delay: -0.4, variant: "linear" },
  { label: "signals", duration: 2.6, delay: -0.8, variant: "pulse" },
  { label: "handlers", duration: 3.1, delay: -1.2, variant: "steps" },
  { label: "components", duration: 2.9, delay: -1.6, variant: "fade" },
];

const variantOrder: Exclude<SignalVariant, "mixed">[] = [
  "impact",
  "linear",
  "pulse",
  "steps",
  "fade",
];

export function SignalColumns({
  withBackground = true,
  speed = 1,
  variant = "mixed",
  columns = defaultColumns,
}: SignalColumnsProps) {
  const safeSpeed = speed > 0 ? speed : 1;

  return (
    <div className="site-signal-grid">
      {columns.map((column, index) => {
        const resolvedVariant = variant === "mixed"
          ? (column.variant ?? variantOrder[index % variantOrder.length])
          : variant;

        return (
        <div key={column.label} className="site-signal-column">
          <span className="site-aside-label">{column.label}</span>
          <SignalRail
            withBackground={withBackground}
            speed={safeSpeed}
            variant={resolvedVariant}
            duration={column.duration}
            delay={column.delay}
          />
        </div>
      )})}
    </div>
  );
}
