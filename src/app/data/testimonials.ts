// Client testimonials data

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image?: string;
  project?: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah & David Muthoni',
    role: 'Wedding Clients',
    content: 'Spice Media captured our wedding day beautifully. Every moment, every emotion was preserved with such care and artistry. When we look at our photos, we relive the joy of that day.',
    rating: 5,
    project: 'Sacred Union at Mount Kenya',
    date: '2024-02-20'
  },
  {
    id: '2',
    name: 'Patrick Kariuki',
    role: 'Family Session',
    content: 'The family portraits we got were beyond our expectations. The photographer made everyone feel comfortable, and the final images captured our family\'s love perfectly.',
    rating: 5,
    date: '2024-03-08'
  },
  {
    id: '3',
    name: 'Grace Njeri',
    role: 'Corporate Client',
    content: 'Professional, punctual, and incredibly talented. Our company headshots and event coverage were exactly what we needed. Highly recommend for any business needs.',
    rating: 5,
    date: '2024-01-25'
  },
  {
    id: '4',
    name: 'John Muriithi',
    role: 'Cultural Event',
    content: 'They understood the cultural significance of our ruracio and documented it with respect and beauty. These photos will be treasured by our family for generations.',
    rating: 5,
    date: '2024-01-28'
  },
  {
    id: '5',
    name: 'Mary Wambui',
    role: 'Birthday Event',
    content: 'My daughter\'s birthday party was captured so wonderfully. Every smile, every laugh - they got it all! Thank you for preserving these memories.',
    rating: 5,
    date: '2024-02-15'
  }
];
