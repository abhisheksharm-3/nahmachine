const FINE_GRID = "[--grid-line:rgba(96,165,250,0.07)] dark:[--grid-line:rgba(96,165,250,0.03)]";
const WIDE_GRID = "[--grid-line:rgba(96,165,250,0.1)] dark:[--grid-line:rgba(96,165,250,0.05)]";
const GRID_LINES =
  "linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)";

/**
 * The faint blue graph-paper backdrop behind the whole page.
 */
export function GridBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <div
        className={`absolute inset-0 ${FINE_GRID}`}
        style={{ backgroundImage: GRID_LINES, backgroundSize: "40px 40px" }}
      />
      <div
        className={`absolute inset-0 ${WIDE_GRID}`}
        style={{ backgroundImage: GRID_LINES, backgroundSize: "200px 200px" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-white/0 dark:from-blue-950/20 dark:to-zinc-950/0" />
    </div>
  );
}
