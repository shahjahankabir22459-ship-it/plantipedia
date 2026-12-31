export function LeafMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M54 10C34 10 14 20 12 42c-.5 5.4 1 9.5 2.5 12 2.5 1.5 6.6 3 12 2.5C48.5 54 58 34 54 10Z"
        fill="#1B4D3E"
        className="dark:fill-[#a5ff9b]"
      />
      <path
        d="M15 51C22 39 32 28 45 19"
        fill="none"
        stroke="#E8F5E9"
        className="dark:stroke-[#062113]"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M27 36l-3-10M35 28l9 2"
        fill="none"
        stroke="#E8F5E9"
        className="dark:stroke-[#062113]"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
