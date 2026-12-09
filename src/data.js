export const photo = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const images = {
  hero: photo('photo-1606811971618-4486d14f3f99', 2000),
  clinic: photo('photo-1629909613654-28e377c37b09'),
  room: photo('photo-1629909615184-74f495363b67'),
  dentist: photo('photo-1612349317150-e413f6a5b16d', 700),
  doctor2: photo('photo-1594824476967-48c8b964273f', 700),
  doctor3: photo('photo-1622253692010-333f2da6031d', 700),
  smile: photo('photo-1507152832244-10d45c7eda57', 900),
  smile2: photo('photo-1616102126465-e9ced2e2e98a', 900),
  smile3: photo('photo-1494790108377-be9c29b29330', 900),
  smile4: photo('photo-1507152832244-10d45c7eda57', 900),
};

export const galleryItems = [
  { image: images.clinic, title: 'A space to feel at ease', category: 'Clinic Interior', description: 'Bright spaces, thoughtful details, a warmer welcome.' },
  { image: images.hero, title: 'Care, down to the smallest detail', category: 'Equipment', description: 'A closer look at a modern treatment environment.' },
  { image: images.smile, title: 'A little more confidence', category: 'Smile Results', description: 'Stock portrait used to illustrate a smile story.' },
  { image: images.room, title: 'Made for your comfort', category: 'Clinic Interior', description: 'A calm setting for your next chapter of care.' },
  { image: images.dentist, title: 'A friendly face at every visit', category: 'Our Team', description: 'Meet the people behind the care. Illustrative team photo.' },
  { image: images.smile2, title: 'Every smile has a story', category: 'Smile Results', description: 'An illustrative portrait, not a clinical treatment result.' },
];

export const doctors = [
  { name: 'Dr. Amelia Bennett', role: 'General & Family Dentistry', qualification: 'DDS · Sample profile', image: images.doctor2 },
  { name: 'Dr. James Wilson', role: 'Cosmetic & Restorative Dentistry', qualification: 'DMD · Sample profile', image: images.dentist },
  { name: 'Dr. Daniel Kim', role: 'Orthodontics & Smile Alignment', qualification: 'DDS, MS · Sample profile', image: images.doctor3 },
];

export const reviews = [
  { name: 'Sophie M.', treatment: 'General dentistry', image: images.smile, quote: 'From the first hello, I felt at ease. Everything was explained clearly, and I never felt rushed. It’s the kind of care that makes you look forward to coming back.' },
  { name: 'Alex R.', treatment: 'Smile consultation', image: photo('photo-1506794778202-cad84cf45f1d', 160), quote: 'I had so many questions about my smile. The team listened, talked me through my options, and helped me understand what a treatment plan could look like.' },
  { name: 'Olivia J.', treatment: 'Family dentistry', image: images.smile2, quote: 'A bright, welcoming space and a genuinely gentle approach. My little one felt comfortable asking questions, and we both left feeling well looked after.' },
  { name: 'Emma L.', treatment: 'Cosmetic consultation', image: images.smile3, quote: 'Thoughtful details, a calm atmosphere, and a team that takes the time to listen. The whole visit felt personal from start to finish.' },
];

export const faqs = [
  ['What can I expect at my first appointment?', 'Your first visit is a chance to get to know each other. We’ll discuss your dental history, listen to your concerns, and explain any recommended examination and next steps before proceeding.'],
  ['Is teeth whitening right for everyone?', 'Whitening suitability depends on your teeth, existing dental work, and oral health. A dental consultation helps you understand the options and whether whitening is appropriate for you.'],
  ['I’m nervous about treatment. Can you help?', 'Let the team know when you book. We can talk through your concerns, explain the visit step by step, and discuss comfort options and breaks with you.'],
  ['How often should I visit the dentist?', 'Your dentist will recommend a checkup schedule based on your individual oral health and care needs. Ask about the right interval at your next visit.'],
  ['Can I choose between braces and clear aligners?', 'Both may be options, depending on your alignment and bite. An orthodontic assessment is needed to discuss suitability, timing, and costs for your particular situation.'],
  ['How do pricing and payment plans work?', 'The packages shown here are illustrative. A real clinic should provide a personalized estimate after assessment, including what’s included, payment options, and any additional costs.'],
];

