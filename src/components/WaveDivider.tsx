interface WaveDividerProps {
  from?: "page" | "tint";
  to?: "page" | "tint";
  flip?: boolean;
}

export function WaveDivider({
  from = "page",
  to = "tint",
  flip = false,
}: WaveDividerProps) {
  const bg = from === "tint" ? "var(--tint)" : "var(--page)";
  const fill = to === "tint" ? "var(--tint)" : "var(--page)";

  return (
    <div
      aria-hidden="true"
      className="relative -my-px w-full overflow-hidden leading-none"
      style={{ backgroundColor: bg }}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block h-10 w-full md:h-16 ${flip ? "scale-x-[-1]" : ""}`}
      >
        <path
          d="M0,36 C320,74 620,2 960,34 C1180,54 1340,42 1440,26 L1440,72 L0,72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
