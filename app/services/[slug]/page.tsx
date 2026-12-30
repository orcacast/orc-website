import { notFound } from 'next/navigation';
import Contact from '@/components/Contact';
import JsonLd from '@/components/JsonLd';
import { Arrow, Label } from '@/components/UI';
import { servicePages } from '@/lib/content/servicePages';
import { pageMetadata } from '@/lib/seo';
import { findService, servicePath, services, startingPrice } from '@/lib/services';
import { serviceGraph } from '@/lib/structuredData';
import { requestLabel, turnaroundConfirmed } from '@/lib/studio';
import styles from './service.module.css';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  return pageMetadata(
    servicePages[service.id].title,
    service.summary + ' ' + startingPrice(service) + '.',
    servicePath(service.id),
  );
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();
  const page = servicePages[service.id];
  return (
    <>
      <JsonLd data={serviceGraph(service)} />
      <section className={styles.hero}>
        <div className="wrap">
          <nav aria-label="Breadcrumb" className={styles.trail}>
            <a href="/">Home</a><span aria-hidden> / </span>
            <span aria-current="page">{service.name}</span>
          </nav>
          <div className={styles.lead}>
            <div>
              <h1>{page.title}</h1>
              <p className="intro">{page.intro}</p>
              <p className={styles.price}>{startingPrice(service)}</p>
              <div className="actions">
                <a className="button" href={'#contact-' + service.id}>{requestLabel} <Arrow /></a>
                <a className="watch" href="/#pricing">Compare pricing <Arrow direction="right" /></a>
              </div>
            </div>
            <section className={styles.story}>
              <Label>Illustrative example</Label>
              <h2>{page.example}</h2>
              <ol>
                {page.beats.map(([time, title, detail]) => (
                  <li key={time}>
                    <span>{time}</span>
                    <div><h3>{title}</h3><p>{detail}</p></div>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      </section>
      <section className="services section">
        <div className="wrap split">
          <div>
            <Label>What to send</Label>
            <h2>Start with a brief.</h2>
            <p className="intro">{service.input}. {service.prompt}</p>
          </div>
          <div className={styles.scope}>
            <h3>What’s included</h3>
            <ul>
              {service.scope.map((item) => <li key={item}>{item}</li>)}
              <li>Vertical MP4 (1080 × 1920) in English or Bahasa Indonesia</li>
              <li>One round of revisions for text, timing and framing</li>
              <li>Private download link for the finished files</li>
            </ul>
            <p>
              We confirm the price, usage rights and delivery date before payment.
              {service.id === 'video-clipping' && turnaroundConfirmed &&
                ' First cuts arrive within three business days of source access, scope approval and payment.'}
            </p>
          </div>
        </div>
      </section>
      <section className="section faq">
        <div className="wrap split">
          <div>
            <h2>Common questions</h2>
            <div className={styles.related}>
              <p>Explore other services</p>
              {services.filter(({ id }) => id !== service.id).map(({ id, name }) => (
                <a key={id} href={servicePath(id)} className="text-link">{name} <Arrow direction="right" /></a>
              ))}
            </div>
          </div>
          <div>
            {page.questions.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>
      <Contact initialService={service.id} />
    </>
  );
}
