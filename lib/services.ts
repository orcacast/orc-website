export const services = [
  {
    id: 'video-clipping',
    name: 'Video Clipping',
    price: 150,
    unit: '3 clips',
    summary:
      'Turn a podcast, interview or webinar into three short stories, each with its own hook and captions.',
    quantity: 3,
    fit: 'When you already have a long recording',
    input: 'One recording up to 60 minutes that you have permission to edit',
    scope: [
      'Three distinct clips, 20–60 seconds each',
      'An opening hook and vertical reframing',
      'Proofread, burned-in captions in one style',
    ],
    link: 'Recording link',
    prompt: 'Who is the audience, how long is the recording and when do you need the clips?',
  },
  {
    id: 'ai-video-ads',
    name: 'AI Video Ads',
    price: 300,
    unit: '1 ad',
    summary:
      'Put your product in the spotlight with cinematic AI scenes, close-ups and a clear reason to buy.',
    quantity: 1,
    fit: 'When the product itself is the story',
    input: 'Approved product images, supported claims and a campaign goal',
    scope: [
      'One 15–30 second commercial',
      'One concept, with a shot plan you approve first',
      'Generated scenes, edit and a call to action',
    ],
    link: 'Product or brand link',
    prompt:
      'What’s the product, who should see the ad and what should they do next? Include your deadline.',
  },
  {
    id: 'ai-ugc',
    name: 'AI UGC',
    price: 150,
    unit: '1 video',
    summary:
      'Introduce your product with a clearly labeled AI presenter and a conversational, creator-style script.',
    quantity: 1,
    fit: 'When you want someone to explain it to camera',
    input: 'Approved product images and facts, plus the tone you want',
    scope: [
      'One 15–30 second creator-style video',
      'One disclosed AI presenter with a synthetic voice',
      'A script you approve first, plus captions',
    ],
    link: 'Product or reference link',
    prompt:
      'Who is the viewer, what should the presenter explain and what tone fits your brand? Include your deadline.',
  },
] as const;

export type ServiceId = (typeof services)[number]['id'];
export function findService(id: string) {
  return services.find((service) => service.id === id);
}

export type Service = (typeof services)[number];
export function servicePath(id: ServiceId) {
  return '/services/' + id;
}

export function startingPrice(service: Service) {
  return 'From US$' + service.price + ' for ' + service.unit;
}
