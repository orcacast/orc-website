import Logo from './Logo';
import { Arrow } from './UI';
import { requestLabel, visibleSlugs } from '@/lib/studio';

export default function Header() {
  return (
    <header className="top">
      <div className="wrap top-inner">
        <Logo />
        <nav aria-label="Main">
          <a href="/#services">Services</a>
          {visibleSlugs.length > 0 && <a href="/#work">Portfolio</a>}
          <a href="/#pricing">Pricing</a>
          <a href="/#about">About</a>
        </nav>
        <a className="button small" href="/#contact">
          {requestLabel} <Arrow />
        </a>
      </div>
    </header>
  );
}
