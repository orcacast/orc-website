import Image from 'next/image';

export default function Logo() {
  return (
    <a href="/" className="wordmark" aria-label="Orcacast home">
      <Image src="/orcacast-light.svg" alt="Orcacast" width={160} height={34} loading="eager" />
    </a>
  );
}
