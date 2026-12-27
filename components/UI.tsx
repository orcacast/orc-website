export function Arrow({ direction = 'up' }: { direction?: 'up' | 'left' | 'right' }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      style={{ transform: 'rotate(' + { up: -45, left: 180, right: 0 }[direction] + 'deg)' }}
    >
      <path
        d="M4 12h16m-7-7 7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Play() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M6 4.8a1.6 1.6 0 0 1 2.4-1.4l12 7.2a1.6 1.6 0 0 1 0 2.8l-12 7.2A1.6 1.6 0 0 1 6 19.2Z" />
    </svg>
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="label">
      <svg width="25" height="22" viewBox="0 0 25 22" aria-hidden>
        {[6, 13, 20, 11, 16, 6].map((h, i) => (
          <rect
            key={i}
            x={i * 4 + 1}
            y={11 - h / 2}
            width="2.4"
            height={h}
            rx="1.2"
            fill="currentColor"
          />
        ))}
      </svg>
      {children}
    </p>
  );
}
