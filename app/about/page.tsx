import About from '@/components/About';
import Contact from '@/components/Contact';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'About the Video Clipping, AI Video Ads & AI UGC Studio',
  'Meet the founder behind Orcacast, an Indonesian studio for video clipping, AI video ads and AI UGC.',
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
