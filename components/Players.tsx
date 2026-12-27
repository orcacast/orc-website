'use client';

import { useEffect, useRef, useState } from 'react';
import { concepts, samples, type Sample, type Concept } from '@/lib/samples';
import { Arrow, Play } from './UI';

function choosePlayer(active: HTMLMediaElement) {
  document.querySelectorAll<HTMLMediaElement>('video, audio').forEach((media) => {
    if (media !== active) media.pause();
  });
}

function Clip({ item, featured = false }: { item: Sample; featured?: boolean }) {
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const src = '/samples/' + item.slug;
  useEffect(() => {
    if (!started || !video.current) return;
    const player = video.current;
    player.focus({ preventScroll: true });
    player.play().catch(() => {
      if (player.error) setError(true);
    });
    return () => player.pause();
  }, [started]);

  return (
    <div className={'clip ' + item.slug}>
      {error ? (
        <p role="alert">
          This edit couldn’t load. <a href={src + '.mp4'}>Open video</a>
        </p>
      ) : started ? (
        <video
          ref={video}
          aria-label={item.title}
          playsInline
          controls
          src={src + '.mp4'}
          poster={src + '.webp'}
          onError={() => setError(true)}
          onPlay={(e) => choosePlayer(e.currentTarget)}
        >
          <track kind="captions" src={src + '.vtt'} srcLang="en" label="English" />
        </video>
      ) : (
        <button
          type="button"
          className="poster"
          onClick={() => setStarted(true)}
        >
          <img
            src={src + '.webp'}
            width="504"
            height="896"
            alt=""
            fetchPriority={featured ? 'high' : 'auto'}
            loading={featured ? 'eager' : 'lazy'}
          />
          <span className="sr-only">Play {item.title}, in English. </span>
          <span className="tag">Demo edit</span>{' '}
          <span className="play">
            <Play />
          </span>
          <span className="hook">
            {item.hook[0]} <br />
            <b>{item.hook[1]}</b>
          </span>{' '}
          <span className="clip-foot">
            <svg viewBox="0 0 118 22" width="118" height="22" aria-hidden>
              {Array.from({ length: 30 }, (_, i) => {
                const h = [4, 7, 12, 5, 16, 21, 14, 7, 12, 5, 9, 15, 8, 19, 13, 6, 4][i % 17]!;
                return (
                  <rect
                    key={i}
                    x={4 * i}
                    y={11 - h / 2}
                    width="2.4"
                    height={h}
                    rx="1.2"
                    fill="currentColor"
                  />
                );
              })}
            </svg>
            {item.duration}
          </span>
        </button>
      )}
      <noscript>
        <a className="direct" href={src + '.mp4'}>
          Watch {item.title}
        </a>
      </noscript>
    </div>
  );
}

function Still({ item, featured = false }: { item: Concept; featured?: boolean }) {
  return (
    <div className="clip still">
      <img
        src={'/samples/' + item.slug + '.webp'}
        alt={item.alt}
        width="720"
        height="1280"
        loading={featured ? 'eager' : 'lazy'}
      />
      <span className="tag">{item.slug === 'mug' ? 'AI presenter · Still' : 'Concept still'}</span>
      <span className="still-title">{item.title}</span>
    </div>
  );
}

export function Deck({ clip }: { clip: Sample }) {
  const featuredItems = [clip, concepts[1], concepts[0]];
  const [index, setIndex] = useState(0);
  const at = (offset: number) =>
    featuredItems[(index + offset + featuredItems.length) % featuredItems.length]!;
  const next = (offset: number) =>
    setIndex((index + offset + featuredItems.length) % featuredItems.length);
  const current = at(0);
  return (
    <div className="deck" role="group" aria-label="Featured studio work">
      <div className="stack">
        {[-1, 1].map((n) => (
          <button
            key={n}
            className={'behind ' + (n === 1 ? 'right' : 'left')}
            type="button"
            tabIndex={-1}
            aria-label={'Show ' + at(n).title}
            onClick={() => next(n)}
          >
            <img src={'/samples/' + at(n).slug + '.webp'} alt="" width="504" height="896" fetchPriority="low" />
          </button>
        ))}
        {'duration' in current ? <Clip item={current} featured /> : <Still item={current} featured />}
      </div>
      <div className="deck-controls">
        <button aria-label="Previous sample" onClick={() => next(-1)}>
          <Arrow direction="left" />
        </button>
        <span aria-live="polite">{'service' in current ? current.service : 'Video Clipping'}</span>
        <button aria-label="Next sample" onClick={() => next(1)}>
          <Arrow direction="right" />
        </button>
      </div>
    </div>
  );
}

function EditCard({ item }: { item: Sample }) {
  return (
    <article>
      <Clip item={item} />
      <p className="kicker">Video Clipping · {item.category}</p>
      <h3>{item.title}</h3>
      <p>{item.context}</p>
      {item.slug === 'coffee' && (
        <details className="original">
          <summary>Listen to the original intro</summary>
          <audio
            controls
            preload="none"
            src="/samples/coffee-source.m4a"
            aria-label="Original intro before editing"
            onPlay={(e) => choosePlayer(e.currentTarget)}
          />
          <p>
            “So, yeah, that first summer, well, here’s what happened. Our first customer paid us in
            coffee.”
          </p>
        </details>
      )}
    </article>
  );
}

export function Examples({ visible }: { visible: readonly string[] }) {
  const [first, ...more] = samples.filter((item) => visible.includes(item.slug));
  const stills = concepts.filter((item) => visible.includes(item.slug));
  if (!visible.length) return null;
  return (
    <section className="section work" id="work">
      <div className="wrap">
        <div className="work-top">
          <h2>Studio portfolio</h2>
          <p>Original concepts with AI-generated imagery and voices.</p>
        </div>
        <div className="examples">
          {first && <EditCard item={first} />}
          {stills.map((item) => (
            <article key={item.slug}>
              <Still item={item} />
              <p className="kicker">{item.service} · Concept still</p>
              <h3>{item.title}</h3>
              <p>{item.context}</p>
              <details className="original">
                <summary>{item.detail}</summary>
                <ol>
                  {item.steps.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ol>
              </details>
            </article>
          ))}
        </div>
        {more.length > 0 && (
          <details
            className="more-clips"
            onToggle={(event) => {
              if (!event.currentTarget.open)
                event.currentTarget.querySelectorAll('video').forEach((video) => video.pause());
            }}
          >
            <summary>More video clipping demos</summary>
            <div className="examples">
              {more.map((item) => (
                <EditCard key={item.slug} item={item} />
              ))}
            </div>
          </details>
        )}
      </div>
    </section>
  );
}
