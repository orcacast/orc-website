import { requestLabel, visibleSlugs } from '@/lib/studio';
import { Arrow, Label, Play } from './UI';
import { Deck } from './Players';
import { concepts, samples } from '@/lib/samples';
import { ServiceMenu } from './Services';

function Waves() {
  return (
    <svg className="waves" viewBox="0 0 1000 500" preserveAspectRatio="none" fill="none" aria-hidden>
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          d={
            'M0 ' +
            (270 + i * 3) +
            ' C 200 ' +
            (80 + i * 11) +
            ' 330 ' +
            (540 - i * 6) +
            ' 550 ' +
            (215 + i * 4) +
            ' S850 ' +
            (20 + i * 12) +
            ' 1000 ' +
            (170 + i * 5)
          }
          stroke="currentColor"
          strokeWidth="1"
        />
      ))}
    </svg>
  );
}

export default function Hero() {
  // Feature one example per service. Any approved clip can represent clipping.
  const clip = samples.find((item) => visibleSlugs.includes(item.slug));
  const deck = clip && concepts.every((item) => visibleSlugs.includes(item.slug));
  return (
    <section className="hero">
      <Waves />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Label>AI video creative studio</Label>
          <h1>
            Short-form videos
            <br />
            built around
            <br />
            <em>your brand.</em>
          </h1>
          <p className="intro">
            Video clipping, AI video ads and AI UGC for TikTok, Reels and Shorts. From a podcast
            highlight to a product launch, projects start at <strong>US$150.</strong>
          </p>
          <div className="actions">
            <a className="button" href="#contact">
              {requestLabel}
              <Arrow />
            </a>
            {visibleSlugs.length > 0 ? (
              <a className="watch" href="#work">
                {clip && (
                  <span>
                    <Play />
                  </span>
                )}
                View portfolio {!clip && <Arrow direction="right" />}
              </a>
            ) : (
              <a className="watch" href="#pricing">
                Compare pricing <Arrow direction="right" />
              </a>
            )}
          </div>
        </div>
        {deck ? <Deck clip={clip} /> : <ServiceMenu />}
      </div>
    </section>
  );
}
