// A small hand-drawn pen arrow that marks a link out to GitHub. The repository tiles, the
// contributor name tags and the two GitHub buttons all use it, so links out look alike.
// Static on purpose: it always sits next to text.
export default function OutArrow({
  className = "h-6 w-6",
  stroke = "var(--ink)",
  strokeWidth = 2.6,
}) {
  return (
    <svg
      viewBox="0 0 28 28"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 22 C 10 17, 15 12, 21.5 6.5" />
      <path d="M12.5 6 C 15.5 6.3, 18.5 6.2, 22 6 C 21.7 9.5, 21.8 12.5, 22.2 15.5" />
    </svg>
  );
}
