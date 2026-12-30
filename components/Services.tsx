import { servicePath, services, type ServiceId } from '@/lib/services';
import { requestLabel, turnaroundConfirmed, visibleSlugs } from '@/lib/studio';
import { Arrow, Label } from './UI';

function ServiceIcon({ id }: { id: ServiceId }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.65"
      fill="none"
      aria-hidden
    >
      {id === 'video-clipping' ? (
        <>
          <circle cx="5.5" cy="5.5" r="3.1" />
          <circle cx="5.5" cy="18.5" r="3.1" />
          <path d="m8 8 13 13M8 16 21 3" />
        </>
      ) : id === 'ai-video-ads' ? (
        <>
          <path d="M2 8a2 2 0 0 1 2-2h6m5 6v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8m13 5 7-4v10l-7-4" />
          <path d="m16 1 1.2 3.8L21 6l-3.8 1.2L16 11l-1.2-3.8L11 6l3.8-1.2z" />
        </>
      ) : (
        <>
          <rect x="5" y="1.6" height="21" width="14" rx="3" />
          <circle cx="12" cy="9" r="2.7" />
          <path d="M7.8 16.5c0-4.4 8.4-4.4 8.4 0M11 19.5h2" />
        </>
      )}
    </svg>
  );
}

export function ServiceMenu() {
  return (
    <div className="menu-panel">
      {services.map((service) => (
        <a key={service.id} href={servicePath(service.id)}>
          <ServiceIcon id={service.id} />
          <span>
            {service.name}
            <small>
              From US${service.price} · {service.unit}
            </small>
          </span>
          <Arrow />
        </a>
      ))}
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="section services">
      <div className="wrap" id={visibleSlugs.length ? undefined : 'work'}>
        <h2>Studio services</h2>
        <div className="examples formats">
          {services.map((service) => (
            <article key={service.id}>
              <ServiceIcon id={service.id} />
              <h3>
                <a href={servicePath(service.id)}>{service.name}</a>
              </h3>
              <p className="fit">{service.fit}</p>
              <p>{service.summary}</p>
              <a
                className="text-link"
                href={servicePath(service.id)}
                aria-label={service.name + ' details and pricing'}
              >
                From US${service.price} · {service.unit}
                <Arrow direction="right" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const terms = [
  ['Format', 'Vertical 9:16 MP4, 1080 × 1920, in one language'],
  ['Revisions', 'One consolidated round for text, timing and framing'],
  ['Timing', 'Delivery date confirmed by email before you pay'],
  ['Delivery', 'Finished files by private link'],
];

export function Pricing() {
  return (
    <section className="section pricing" id="pricing">
      <div className="wrap">
        <Label>Pricing</Label>
        <h2>One project at a time.</h2>
        <div className="examples prices">
          {services.map((service) => (
            <article key={service.id} id={service.id}>
              <h3>{service.name}</h3>
              <p className="fee">
                <small>From </small>US${service.price} <small> / {service.unit}</small>
              </p>
              <h4>You provide</h4>
              <p className="input">{service.input}</p>
              <h4>You get</h4>
              <ul>
                {service.scope.map((term) => (
                  <li key={term}>{term}</li>
                ))}
                {service.id === 'video-clipping' && turnaroundConfirmed && (
                  <li>
                    First cuts within three business days of source access, scope approval and payment
                  </li>
                )}
              </ul>
              <a
                className="button"
                href={'#contact-' + service.id}
                aria-label={requestLabel + ' for ' + service.name}
              >
                {requestLabel}
                <Arrow />
              </a>
            </article>
          ))}
        </div>
        <h3 className="terms-title">Included in every project</h3>
        <dl className="terms">
          {terms.map(([name, detail]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="terms-note">
          We’ll confirm the final fee and usage rights in writing before payment. You handle posting and
          ad spend.
        </p>
      </div>
    </section>
  );
}
