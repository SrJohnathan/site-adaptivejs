type SignalVariant = "linear" | "impact" | "pulse" | "steps" | "fade";

export type SignalDirection = "vertical" | "horizontal";

type SignalRailProps = {
  withBackground?: boolean;
  speed?: number;
  variant?: SignalVariant;
  direction?: SignalDirection;
  duration?: number;
  delay?: number;
  className?: string;
};

export function SignalRail({
  withBackground = true,
  speed = 1,
  variant = "linear",
  direction = "vertical",
  duration = 3,
  delay = 0,
  className = "",
}: SignalRailProps) {
  const safeSpeed = speed > 0 ? speed : 1;
  const railClass = [
    "site-signal-rail",
    !withBackground ? "site-signal-rail-plain" : "",
    direction === "horizontal" ? "site-signal-rail-horizontal" : "",
    className,
  ].filter(Boolean).join(" ");

  return (
    <div className={railClass}>
      <span
        className={`site-signal-orb site-signal-orb-${variant}${direction === "horizontal" ? " site-signal-orb-horizontal" : ""}`}
        style={`--signal-duration:${duration / safeSpeed}s;--signal-delay:${delay / safeSpeed}s;`}
      />
    </div>
  );
}
