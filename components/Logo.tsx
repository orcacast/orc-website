export function Fin({ ink, accent }: { ink: string; accent: string }) {
  return (
    <svg viewBox="0 0 44 36" width="44" height="36" fill={ink} aria-hidden>
      <path d="M1 27C7 25 12 22 17 15C22 8 28 3 36 2C31 10 30 17 36 23C29 25 25 19 18 22C12 25 8 29 1 27Z" />
      <path
        d="M3 31C11 32 16 24 23 25C30 25 34 31 43 24C39 31 33 33 25 31C16 28 12 36 3 31Z"
        fill={accent}
      />
    </svg>
  );
}

export default function Logo() {
  return (
    <a href="/" className="wordmark" aria-label="Orcacast home">
      <Fin ink="currentColor" accent="var(--teal)" />
      Orcacast
    </a>
  );
}
