import { Label } from './UI';

export default function About({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2';
  return (
    <section id="about" className="section about">
      <div className="wrap split">
        <div>
          <Label>About Orcacast</Label>
          <Heading>A short-form video studio in Indonesia.</Heading>
        </div>
        <div className="bio">
          <p>
            Orcacast creates short videos in English and Bahasa Indonesia for creators and brands.
          </p>
          <p>
            For podcasts and interviews, we look for stories and answers that make sense even if
            you’ve never seen the full episode.
          </p>
          <p>
            For product videos, we start with a question a buyer might ask. An AI video ad can show
            the answer in a close-up or demo. An AI UGC video uses a clearly labeled AI presenter
            to explain it on camera.
          </p>
        </div>
      </div>
    </section>
  );
}
