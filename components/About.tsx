import { Label } from './UI';

export default function About({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section id="about" className="section about">
      <div className="wrap split">
        <div>
          <Label>About Orcacast</Label>
          <Heading>One studio. One point of contact.</Heading>
        </div>
        <div className="bio">
          <p>
            I run Orcacast from Indonesia and work in English and Bahasa Indonesia. I edit long
            recordings into clips and create product ads with AI.
          </p>
          <p>
            For a podcast, I listen for the answer that makes sense on its own. For a product, I start
            with the one detail a buyer needs to see or hear. Then we choose a close-up, a presenter or a
            short demonstration to show it.
          </p>
          <p>You work directly with me from the first brief through revisions.</p>
        </div>
      </div>
    </section>
  );
}
