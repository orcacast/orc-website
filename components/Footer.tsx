import Logo from './Logo';
import { contactEmail } from '@/lib/seo';

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-inner">
        <Logo />
        <a href={'mailto:' + contactEmail}>{contactEmail}</a>
        <a href="/about">About</a>
        <a href="/privacy">Privacy</a>
        <span>© {new Date().getFullYear()} Orcacast</span>
      </div>
    </footer>
  );
}
