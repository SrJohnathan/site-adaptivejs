'hydrate';

import {
  AArrowDownIcon,
  LayoutGridIcon,
  LogInIcon,
  MoonIcon,
  SunIcon
} from "@adaptive-js/lucide-animation-icons";
import { useLayoutEffect, useReactive, useRef } from "@adaptive-js/web";

type IconEntry = {
  id: string;
  name: string;
  importName: string;
  Component: (props: { size?: number; className?: string; animateOnHover?: boolean }) => any;
  notes: string;
};

type AnimatedIconsDialogDemoProps = {
  openLabel: string;
  closeLabel: string;
  searchPlaceholder: string;
  selectedLabel: string;
  resultsLabel: string;
  emptyLabel: string;
};

const ICONS: IconEntry[] = [
  {
    id: "sun",
    name: "Sun",
    importName: "SunIcon",
    Component: SunIcon,
    notes: "Staggered sun rays with one-shot hover sequence."
  },
  {
    id: "moon",
    name: "Moon",
    importName: "MoonIcon",
    Component: MoonIcon,
    notes: "Rotational wobble for theme toggles and night actions."
  },
  {
    id: "login",
    name: "Log In",
    importName: "LogInIcon",
    Component: LogInIcon,
    notes: "Directional motion for auth and external action buttons."
  },
  {
    id: "layout-grid",
    name: "Layout Grid",
    importName: "LayoutGridIcon",
    Component: LayoutGridIcon,
    notes: "Grid swap animation for layout and view-mode controls."
  },
  {
    id: "a-arrow-down",
    name: "A Arrow Down",
    importName: "AArrowDownIcon",
    Component: AArrowDownIcon,
    notes: "Split letter and arrow motion for educational or sorting UI."
  }
];

export function AnimatedIconsDialogDemo(props: AnimatedIconsDialogDemoProps) {
  const [open, setOpen] = useReactive(false);
  const [query, setQuery] = useReactive("");
  const [selectedId, setSelectedId] = useReactive(ICONS[0].id);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filteredIcons = () => {
    const value = query().trim().toLowerCase();
    if (!value) {
      return ICONS;
    }

    return ICONS.filter((icon) => {
      const haystack = `${icon.name} ${icon.importName} ${icon.notes}`.toLowerCase();
      return haystack.includes(value);
    });
  };

  const selectedIcon = () => {
    return ICONS.find((icon) => icon.id === selectedId()) ?? ICONS[0];
  };

  useLayoutEffect(() => {
    if (!open()) {
      document.body.style.removeProperty("overflow");
      return;
    }

    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.removeProperty("overflow");
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  return (
    <div className="site-animated-icons-demo">
      <button
        className="site-header-action"
        onClick={() => {
          setOpen(true);
        }}
      >
        {props.openLabel}
      </button>

      {() => {
        if (!open()) {
          return <span hidden aria-hidden="true" />;
        }

        const ActiveIcon = selectedIcon().Component;
        const visibleIcons = filteredIcons();

        return (
          <div
            className="site-dialog-backdrop"
            onClick={(event: MouseEvent) => {
              if (event.target === event.currentTarget) {
                setOpen(false);
              }
            }}
          >
            <div className="site-dialog-panel">
              <div className="site-dialog-header">
                <div className="grid gap-1">
                  <span className="site-kicker">lucide-animation-icons</span>
                  <h3 className="text-2xl font-semibold text-[var(--site-text)]">Animated icon gallery</h3>
                </div>
                <button
                  className="site-header-action"
                  onClick={() => {
                    setOpen(false);
                  }}
                >
                  {props.closeLabel}
                </button>
              </div>

              <div className="site-dialog-toolbar">
                <input
                  ref={inputRef}
                  value={query()}
                  onInput={(event: InputEvent) => {
                    const target = event.currentTarget as HTMLInputElement;
                    setQuery(target.value);
                  }}
                  placeholder={props.searchPlaceholder}
                  className="site-dialog-search"
                />
                <span className="site-muted-2 text-[11px] uppercase tracking-[0.22em]">
                  {props.resultsLabel}: {visibleIcons.length}
                </span>
              </div>

              <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
                <div className="site-icon-grid">
                  {visibleIcons.length === 0 ? (
                    <div className="site-icon-empty">{props.emptyLabel}</div>
                  ) : (
                    visibleIcons.map((icon) => {
                      const PreviewIcon = icon.Component;
                      const isActive = icon.id === selectedId();

                      return (
                        <button
                          key={icon.id}
                          className={`site-icon-card ${isActive ? "site-icon-card-active" : ""}`}
                          onMouseEnter={() => {
                            setSelectedId(icon.id);
                          }}
                          onClick={() => {
                            setSelectedId(icon.id);
                          }}
                        >
                          <PreviewIcon size={26} animateOnHover={true} />
                          <div className="grid gap-1 text-left">
                            <span className="text-sm font-semibold text-[var(--site-text)]">{icon.name}</span>
                            <span className="site-muted-2 text-[11px] uppercase tracking-[0.2em]">
                              {icon.importName}
                            </span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>

                <aside className="site-icon-preview">
                  <span className="site-aside-label">{props.selectedLabel}</span>
                  <div className="site-icon-preview-stage">
                    <ActiveIcon size={56} animateOnHover={true} />
                  </div>
                  <div className="grid gap-2 text-sm leading-7 text-[var(--site-text-soft)]">
                    <span className="text-lg font-semibold text-[var(--site-text)]">{selectedIcon().name}</span>
                    <code className="site-inline-code">import {"{ "}{selectedIcon().importName}{" }"} from "@adaptive-js/lucide-animation-icons"</code>
                    <p>{selectedIcon().notes}</p>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        );
      }}
    </div>
  );
}
