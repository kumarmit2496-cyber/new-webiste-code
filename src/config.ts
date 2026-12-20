export const site = {
  name: 'Papu Baba',
  phone: '8789462789',
  address: 'Ramgarhiya Ram Mandir, Mathiya, Ara, Bihar, India',
};

export const pricing = [
  { name: '1-hour consultation', duration: '1 hour', fee: 500 },
  { name: 'Extended consultation', duration: 'More than 1 hour', fee: 1000 },
];

export const services = [
  ['Kundli Analysis', 'A study of your kundli, its houses, planets and dashas.'],
  ['Horoscope Reading', 'What the coming period may hold, based on your sign and chart.'],
  ['Marriage Compatibility', 'Kundli matching for couples and families before marriage.'],
  ['Career & Job Guidance', 'Direction on work choices, changes and timing.'],
  ['Business & Financial Guidance', 'Astrological perspective on ventures and money decisions.'],
  ['Personal Life Consultation', 'A private talk about family, relationships and worries.'],
  ['Birth Chart Analysis', 'Your strengths and challenges as seen in your birth chart.'],
].map(([title, text]) => ({ title, text }));

export const whatsappLink = (service = '') =>
  `https://wa.me/91${site.phone}?text=` + encodeURIComponent(
    `Hello ${site.name},\nI want to book an astrology consultation.\n\nName:\nMobile Number:\nService: ${service}\nPreferred Date:\nPreferred Time:\nConsultation Method:\n\nPlease share the available slots.`);
