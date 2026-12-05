const paths = {
  diagonal: "M5 19 19 5M8 5h11v11",
  down: "M12 4v16m-6-6 6 6 6-6",
  left: "M20 12H4m6-6-6 6 6 6",
  right: "M4 12h16m-6-6 6 6-6 6",
  horizontal: "M3 12h18m-4-4 4 4-4 4M7 8l-4 4 4 4",
};

export function ArrowIcon({ direction = "diagonal" }: { direction?: keyof typeof paths }) {
  return (
    <svg className="arrow-icon" aria-hidden="true" focusable="false" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[direction]} />
    </svg>
  );
}
