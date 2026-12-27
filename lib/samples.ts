export const samples = [
  {
    slug: 'coffee',
    category: 'Founder interview',
    title: 'Paid in coffee',
    hook: ['Our first', 'customer'],
    duration: '0:24',
    context: 'A café owner’s offer becomes the opening line. Compare the original intro below.',
  },
  {
    slug: 'question',
    category: 'Two-speaker podcast',
    title: 'The better question',
    hook: ['I changed', 'the question'],
    duration: '0:26',
    context: 'A founder and a host trade questions. The portrait and captions follow each speaker.',
  },
  {
    slug: 'email',
    category: 'Short lesson',
    title: 'The difficult email',
    hook: ['Start with', 'a voice note'],
    duration: '0:24',
    context: 'A writing lesson in three steps, cut to fit a single vertical frame.',
  },
] as const;

export type Sample = (typeof samples)[number];

export const concepts = [
  {
    slug: 'citrus',
    title: 'A burst of citrus',
    service: 'AI Video Ads',
    alt: 'An orange soda can suspended in a splash with slices of citrus.',
    context:
      'A product ad concept for a fictional sparkling drink. The idea is to make the viewer hear the fizz before the can appears.',
    detail: 'See the shot plan',
    steps: [
      'Open on a close-up of the tab snapping back.',
      'Cut to a spray of citrus as the can turns toward the camera.',
      'Hold on the label with the line “Meet your new afternoon fizz.”',
    ],
  },
  {
    slug: 'mug',
    title: 'Coffee to go',
    service: 'AI UGC',
    alt: 'An AI-generated presenter holding a green travel cup in a sunny kitchen.',
    context:
      'A fictional AI presenter introduces a reusable cup in a morning routine. The script shows the product without inventing a customer review.',
    detail: 'Read the presenter script',
    steps: [
      '“Taking your coffee on the train?”',
      '“Brew it at home, twist on the lid and take this cup along for the ride.”',
      '“Pick your color and get ready for tomorrow morning.”',
    ],
  },
] as const;

export type Concept = (typeof concepts)[number];
