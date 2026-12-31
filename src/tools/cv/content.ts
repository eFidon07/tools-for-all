import type { Content } from '../types';

export const content: Content = {
  id: 'cv', slug: 'cv-builder', group: 'study',
  name: 'CV builder',
  short: 'A clean, simple CV that hiring software can read.',
  title: 'Free CV Builder Nigeria: Simple, ATS-Friendly CV',
  description: 'Build a clean one-column CV that hiring software can read, then print it or save it as a PDF. Free, with no sign-up.',
  how: [
    'Many employers scan CVs with software before a person sees them. Plain headings, one column and real text are easier to read than tables, icons and graphics, so that is all this layout uses.',
    'Start each line with what you did and add a number where you can. “Trained four new staff” says more than “responsible for training”.',
    'You can keep several versions, one for each kind of job. They stay in your browser and nothing is uploaded.',
  ],
  faq: [
    ['How long should a CV be?', 'One page is enough for under about ten years of experience. Two is fine beyond that. Cut old and unrelated jobs first.'],
    ['Should I add a photo, age or state of origin?', 'Usually not, unless the advert asks. They take space from your experience and can invite bias.'],
    ['What if I have no work experience?', 'Use the experience section for internships, NYSC, volunteering, school projects and freelance jobs, described the same way.'],
  ],
};
