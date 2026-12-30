import JsonLd from '@/components/JsonLd';
import { organizationGraph } from '@/lib/structuredData';
import Hero from '@/components/Hero';
import { Examples } from '@/components/Players';
import About from '@/components/About';
import Contact from '@/components/Contact';
import ProcessSteps from '@/components/ProcessSteps';
import { Services, Pricing } from '@/components/Services';
import { visibleSlugs } from '@/lib/studio';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  'Video Clipping, AI Video Ads & AI UGC',
  'Turn long recordings into short clips, showcase a product with cinematic AI ads or introduce it with a disclosed AI presenter. Projects from US$150.',
  '/',
);

const questions = [
  [
    'Which service should I choose?',
    'If you already have a long recording, choose Video Clipping. For a commercial built around the product itself, choose AI Video Ads. If you want someone to explain it to camera, choose AI UGC.',
  ],
  [
    'Is AI UGC a real customer review?',
    'No. The presenter and voice are synthetic and clearly labeled. We use your approved product facts and never invent personal experience, testimonials or results.',
  ],
  [
    'Can I use the video in paid ads?',
    'Tell us the platforms, markets and dates you have in mind. We’ll check usage rights for product assets, voices, presenters and other media, then confirm the permitted uses and any licensing costs in writing.',
  ],
  [
    'What if my recording has fewer than three strong moments?',
    'We review your recording before invoicing. If we can’t find three useful clips, we’ll ask for another recording or decline the project.',
  ],
  [
    'What counts as a revision?',
    'Send one set of notes on text, timing and framing. We agree on a separate price before changing an approved concept, script, presenter, selected moment or export format.',
  ],
  [
    'How will you handle my materials?',
    'We agree on access and deletion dates before work begins. We ask permission before sharing assets with external AI tools or showing any work in our portfolio.',
  ],
  [
    'Do you publish or manage ads?',
    'You receive finished files to publish on your accounts. We don’t run campaigns, buy ad space or guarantee views or sales.',
  ],
];

export default function Home() {
  return (
    <>
      <JsonLd data={organizationGraph()} />
      <Hero />
      <Services />
      <Examples visible={visibleSlugs} />
      <ProcessSteps />
      <Pricing />
      <About />
      <section className="section faq">
        <div className="wrap split">
          <h2>Common questions</h2>
          <div>
            {questions.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </>
  );
}
