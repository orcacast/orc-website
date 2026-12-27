import { contactEmail, pageMetadata } from '@/lib/seo';
import { mailEnabled } from '@/lib/studio';
import { Label } from '@/components/UI';

export const metadata = pageMetadata(
  'Privacy',
  'How Orcacast handles video briefs, recordings and product assets.',
  '/privacy',
);
export default function Privacy() {
  return (
    <>
      <article className="wrap privacy section">
        <Label>Studio information</Label>
        <h1>Privacy</h1>
        <h2>Project requests</h2>
        <p>
          I use your name, email, service, language, brief and optional project link to review your
          request, respond and agree on a project. Share only material you have permission to share.
          Please leave out passwords.
        </p>
        <p>
          {mailEnabled
            ? 'The website sends requests through Resend to my Orcacast inbox. It keeps temporary request fingerprints and counters to prevent spam and duplicate messages. It does not store your brief in a website database.'
            : 'The request tool opens a draft in your email app. Your details stay in this browser until you open the draft. Only sending the email shares your request with my inbox.'}
        </p>
        <h2>Access and retention</h2>
        <p>
          I work in Indonesia. I and the email services involved in delivery process your inquiry. I
          delete unused inquiries from my inbox after 30 days. If we work together, we agree on storage,
          access and deletion dates for your recordings, scripts and brand assets before production.
        </p>
        <p>
          I ask your permission before using external AI tools with your materials or including a project
          in my portfolio. The form does not accept file uploads.
        </p>
        <h2>Site traffic</h2>
        <p>
          There are no advertising pixels or analytics tools on this site. The host may process technical
          details such as IP addresses to deliver pages and protect the site. Demo media plays directly
          from this site.
        </p>
        <h2>Questions or deletion requests</h2>
        <p>
          Email <a href={'mailto:' + contactEmail}>{contactEmail}</a> from the address you used for your
          request.
        </p>
      </article>
    </>
  );
}
