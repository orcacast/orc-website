import { findService } from '../services';
export const languages = ['English', 'Bahasa Indonesia', 'Other'];
export type Inquiry = Record<'name' | 'email' | 'service' | 'recording' | 'language' | 'brief', string>;
export type Errors = Partial<Inquiry>;

export function parseInquiry(input: Record<string, unknown>) {
  const field = (name: keyof Inquiry) => (typeof input[name] === 'string' ? input[name].trim() : '');
  const data = {
    name: field('name'),
    email: field('email'),
    service: field('service'),
    recording: field('recording'),
    language: field('language'),
    brief: field('brief'),
  };
  const errors: Errors = {};
  if (!data.name || data.name.length > 80 || /[\x00-\x1f]/.test(data.name))
    errors.name = 'Enter your name using up to 80 characters.';
  if (
    data.email.length > 254 ||
    !/^[a-z\d!#$%&'*+/=?^_`{|}~.-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(data.email) ||
    /(^\.|\.\.|\.@|@-|\.-|-(\.|$))/.test(data.email)
  )
    errors.email = 'Enter a valid email address.';
  if (!findService(data.service)) errors.service = 'Choose Video Clipping, AI Video Ads or AI UGC.';
  if (data.recording || (input.recording != null && typeof input.recording !== 'string')) {
    try {
      const url = new URL(data.recording);
      if (
        !/^https:\/\//i.test(data.recording) ||
        /\s/.test(data.recording) ||
        url.username ||
        url.password ||
        data.recording.length > 2048
      )
        throw new Error();
    } catch {
      errors.recording = 'Use an HTTPS link without credentials, or leave this blank.';
    }
  }
  if (!languages.includes(data.language)) errors.language = 'Choose a language.';
  if (data.brief.length < 10 || data.brief.length > 1500 || data.brief.includes('\0'))
    errors.brief = 'Describe your project in 10 to 1,500 characters.';
  return { data, errors };
}

export function emailText(d: Inquiry) {
  return [
    'Service: ' + findService(d.service)?.name,
    'Name: ' + d.name,
    'Email: ' + d.email,
    'Language: ' + d.language,
    'Project link: ' + (d.recording || 'To follow'),
    '',
    d.brief,
  ].join('\n');
}

export function emailSubject(d: Inquiry) {
  return 'Orcacast quote request - ' + findService(d.service)?.name;
}
