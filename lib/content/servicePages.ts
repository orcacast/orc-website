import type { ServiceId } from '../services';

type ServicePage = {
  title: string;
  intro: string;
  example: string;
  beats: [string, string, string][];
  questions: [string, string][];
};

export const servicePages: Record<ServiceId, ServicePage> = {
  'video-clipping': {
    title: 'Podcast & Video Clipping for Reels, TikTok and Shorts',
    intro:
      'Orcacast turns one podcast, interview or webinar into three captioned vertical clips. Each cut runs 20–60 seconds and makes sense to someone who missed the full conversation.',
    example: 'Three cuts from a café interview',
    beats: [
      ['Clip 01', 'The first sale', 'Open with the owner describing the first order. End on what the customer came back for.'],
      ['Clip 02', 'The menu mistake', 'Keep the question about the slow lunch line. Cut to the decision to take half the drinks off the menu.'],
      ['Clip 03', 'The morning routine', 'Follow the barista through one practical tip for adjusting the grinder before opening.'],
    ],
    questions: [
      ['Can you clip a YouTube video?', 'Yes, if you own the recording or have permission to edit and reuse it. Send a link for review. We may need the original file for a clean export.'],
      ['Do we need to pick timestamps?', 'No. Tell us who the clips are for and which topics matter. We look for complete answers, stories and demonstrations. You can also flag moments to include or avoid.'],
      ['What happens if the recording has fewer than three usable moments?', 'We check the recording before invoicing. If it cannot support three distinct clips, we’ll ask for another recording or decline the project.'],
    ],
  },
  'ai-video-ads': {
    title: 'AI Video Ads for Product Campaigns',
    intro:
      'Orcacast creates a 15–30 second vertical product ad from approved product images and claims. You review the shot plan before we generate scenes and edit the commercial.',
    example: 'A 20-second citrus drink ad',
    beats: [
      ['0–4s', 'Open the can', 'Start tight on the pull tab. Cut on the snap to a burst of bubbles.'],
      ['4–14s', 'Show the pour', 'Follow the drink over ice. Hold the can beside the glass so the label stays readable.'],
      ['14–20s', 'Make the offer clear', 'End on the approved pack shot with one invitation, “Explore the citrus range.”'],
    ],
    questions: [
      ['Can we start with product photos?', 'Yes. Send clear views of the packaging and label, your brand guidelines and the exact claims cleared for use. We’ll identify any shots that need real product footage.'],
      ['How is an AI video ad different from AI UGC?', 'Choose an AI video ad when the viewer needs to see the product in action. Choose AI UGC when a presenter explaining a feature would make the decision easier.'],
      ['Can we run the finished video as a paid ad?', 'Send the platforms, markets and campaign dates. We confirm permitted uses and any licensing costs in writing before payment. You manage placement and ad spend.'],
    ],
  },
  'ai-ugc': {
    title: 'AI UGC Videos with a Disclosed AI Presenter',
    intro:
      'Orcacast creates 15–30 second creator-style product videos with a labeled AI presenter and synthetic voice. You approve the script before production. The presenter explains your product without posing as a customer.',
    example: 'A 20-second travel mug script',
    beats: [
      ['0–4s', 'Ask a buyer’s question', '“How do you clean the inside of this lid?”'],
      ['4–15s', 'Explain the feature', '“Twist the top, lift out the seal and rinse both pieces. Here’s the groove where the seal fits back in.”'],
      ['15–20s', 'Point to the next step', '“Check the care guide for your mug size before you order.”'],
    ],
    questions: [
      ['Is AI UGC a real customer testimonial?', 'No. UGC stands for user-generated content. This service uses a similar conversational style with a disclosed synthetic presenter. We never invent a purchase, personal experience or result.'],
      ['What can we approve before production?', 'You review the script, presenter and voice before the full video is made. Share your preferred tone, product pronunciation and any phrases the presenter should avoid.'],
      ['Can the presenter speak Bahasa Indonesia?', 'Yes. Choose English or Bahasa Indonesia for the video and captions. A second language version needs a separate quote.'],
    ],
  },
};
