import About from '@/components/About';
import Contact from '@/components/Contact';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'About the Studio',
  'Orcacast is a short-form video studio in Indonesia offering video clipping, AI video ads and AI UGC in English and Bahasa Indonesia.',
  '/about',
);
export default function AboutPage() {
  return (
    <>
      <About standalone />
      <Contact />
    </>
  );
}
