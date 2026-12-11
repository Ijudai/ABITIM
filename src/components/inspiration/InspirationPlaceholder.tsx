type InspirationPlaceholderProps = {
  variant: "furniture" | "room";
};

/**
 * Deliberately abstract plate for a pending photograph. It shows ruled
 * geometry rather than a furniture silhouette, so a placeholder can never be
 * mistaken for a finished design; the PhotoFrame label names it as pending.
 */
export function InspirationPlaceholder({ variant }: InspirationPlaceholderProps) {
  const isRoom = variant === "room";
  const width = isRoom ? 1200 : 800;
  const height = isRoom ? 675 : 1000;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <rect width={width} height={height} className="fill-sand" />
      <rect
        y={height * 0.78}
        width={width}
        height={height * 0.22}
        className="fill-walnut/5"
      />

      <line
        x1={width * 0.12}
        y1="0"
        x2={width * 0.12}
        y2={height}
        strokeWidth="1"
        className="stroke-line-strong"
      />
      <line
        x1={width * 0.88}
        y1="0"
        x2={width * 0.88}
        y2={height}
        strokeWidth="1"
        className="stroke-line-strong"
      />
      <line
        x1="0"
        y1={height * 0.78}
        x2={width}
        y2={height * 0.78}
        strokeWidth="1"
        className="stroke-charcoal/35"
      />

      <rect
        x={width * 0.3}
        y={height * 0.28}
        width={width * 0.4}
        height={height * 0.4}
        fill="none"
        strokeWidth="1.5"
        className="stroke-walnut/45"
      />
      <line
        x1={width * 0.5}
        y1={height * 0.18}
        x2={width * 0.5}
        y2={height * 0.78}
        strokeWidth="1"
        className="stroke-line-strong"
      />
      <circle
        cx={width * 0.5}
        cy={height * 0.18}
        r="3"
        className="fill-walnut/45"
      />
    </svg>
  );
}
