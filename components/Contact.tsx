import { requestLabel, mailEnabled } from '@/lib/studio';
import { services } from '@/lib/services';
import { contactEmail } from '@/lib/seo';
import ContactForm from './ContactForm';
import { Label } from './UI';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      {services.map((service) => (
        <span aria-hidden key={service.id} id={'contact-' + service.id} className="quote-target" />
      ))}
      <div className="wrap split">
        <div>
          <Label>Get in touch</Label>
          <h2>{requestLabel}</h2>
          <p>
            Tell me what you’re making, who it’s for and when you need it. I’ll confirm the scope, price
            and available dates by email. A request doesn’t reserve a slot.
          </p>
          <a className="contact-email" href={'mailto:' + contactEmail}>
            {contactEmail}
          </a>
        </div>
        <ContactForm enabled={mailEnabled} />
      </div>
    </section>
  );
}
