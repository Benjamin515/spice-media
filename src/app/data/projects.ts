// Photography project data structure for Spice Media

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: 'wedding' | 'portrait' | 'cultural' | 'landscape' | 'corporate' | 'family' | 'event';
  mood: 'warm' | 'dramatic' | 'soft' | 'candid';
  location: string;
  date: string;
  description: string;
  shortDescription: string;
  heroImage: string;
  coverImage: string;
  images: ProjectImage[];
  chapters?: Chapter[];
  featured: boolean;
  tags: string[];
}

export interface ProjectImage {
  id: string;
  url: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface Chapter {
  id: string;
  title: string;
  content: string;
  images: string[];
}

// Mock project data
export const projects: Project[] = [
  {
    id: '1',
    title: 'Sacred Union at Mount Kenya',
    slug: 'sacred-union-mount-kenya',
    category: 'wedding',
    mood: 'warm',
    location: 'Meru, Kenya',
    date: '2024-02-14',
    description: 'A breathtaking celebration of love against the majestic backdrop of Mount Kenya. This wedding captured the perfect blend of traditional Kenyan customs and modern elegance.',
    shortDescription: 'Traditional meets modern in this stunning Mount Kenya wedding celebration',
    heroImage: 'wedding-hero',
    coverImage: 'wedding-cover',
    featured: true,
    tags: ['wedding', 'outdoor', 'traditional', 'meru'],
    images: [
      { id: 'w1', url: 'wedding-1', caption: 'The couple during their first look' },
      { id: 'w2', url: 'wedding-2', caption: 'Traditional ceremony moments' },
      { id: 'w3', url: 'wedding-3', caption: 'Dancing under the African sky' },
      { id: 'w4', url: 'wedding-4', caption: 'Family blessings' },
    ],
    chapters: [
      {
        id: 'c1',
        title: 'The Preparation',
        content: 'As the sun rose over the hills of Meru, the bride and her attendants prepared in the family home, surrounded by laughter, prayer, and generations of love.',
        images: ['prep-1', 'prep-2']
      },
      {
        id: 'c2',
        title: 'The Ceremony',
        content: 'Under a canopy of acacia trees, with Mount Kenya watching over, two families became one. The blend of traditional rites and modern vows created a ceremony rich in meaning and beauty.',
        images: ['ceremony-1', 'ceremony-2', 'ceremony-3']
      },
      {
        id: 'c3',
        title: 'The Celebration',
        content: 'As evening descended, the celebration erupted with dance, music, and feasting. The joy was palpable, the memories unforgettable.',
        images: ['celebration-1', 'celebration-2']
      }
    ]
  },
  {
    id: '2',
    title: 'Ruracio: Honoring Tradition',
    slug: 'ruracio-honoring-tradition',
    category: 'cultural',
    mood: 'warm',
    location: 'Mitunguu, Meru',
    date: '2024-01-20',
    description: 'A deeply meaningful traditional dowry ceremony that brings together families and honors Kikuyu heritage. Every detail tells a story of respect, love, and cultural continuity.',
    shortDescription: 'Traditional dowry ceremony celebrating heritage and family unity',
    heroImage: 'ruracio-hero',
    coverImage: 'ruracio-cover',
    featured: true,
    tags: ['cultural', 'ruracio', 'tradition', 'family'],
    images: [
      { id: 'r1', url: 'ruracio-1', caption: 'The traditional welcome' },
      { id: 'r2', url: 'ruracio-2', caption: 'Elders in ceremony' },
      { id: 'r3', url: 'ruracio-3', caption: 'Cultural exchange' },
      { id: 'r4', url: 'ruracio-4', caption: 'Celebration and unity' },
    ]
  },
  {
    id: '3',
    title: 'Faces of Meru',
    slug: 'faces-of-meru',
    category: 'portrait',
    mood: 'dramatic',
    location: 'Meru County',
    date: '2024-03-10',
    description: 'A portrait series capturing the strength, wisdom, and beauty of the people of Meru. Each face tells a unique story of resilience and hope.',
    shortDescription: 'Powerful portraits celebrating the people and spirit of Meru',
    heroImage: 'portrait-hero',
    coverImage: 'portrait-cover',
    featured: true,
    tags: ['portrait', 'documentary', 'people', 'culture'],
    images: [
      { id: 'p1', url: 'portrait-1', caption: 'Elder wisdom' },
      { id: 'p2', url: 'portrait-2', caption: 'Youth and hope' },
      { id: 'p3', url: 'portrait-3', caption: 'Working hands' },
      { id: 'p4', url: 'portrait-4', caption: 'Mother and child' },
    ]
  },
  {
    id: '4',
    title: 'Meru Landscapes',
    slug: 'meru-landscapes',
    category: 'landscape',
    mood: 'soft',
    location: 'Meru County',
    date: '2024-02-28',
    description: 'The breathtaking natural beauty of Meru County, from rolling tea plantations to dramatic mountain vistas. A visual ode to our home.',
    shortDescription: 'Exploring the natural beauty and diverse landscapes of Meru County',
    heroImage: 'landscape-hero',
    coverImage: 'landscape-cover',
    featured: false,
    tags: ['landscape', 'nature', 'meru', 'mount kenya'],
    images: [
      { id: 'l1', url: 'landscape-1', caption: 'Dawn over tea plantations' },
      { id: 'l2', url: 'landscape-2', caption: 'Mount Kenya majesty' },
      { id: 'l3', url: 'landscape-3', caption: 'River valleys' },
      { id: 'l4', url: 'landscape-4', caption: 'Sunset over the highlands' },
    ]
  },
  {
    id: '5',
    title: 'Corporate Excellence',
    slug: 'corporate-excellence',
    category: 'corporate',
    mood: 'dramatic',
    location: 'Meru Town',
    date: '2024-01-15',
    description: 'Professional headshots and corporate event coverage for leading businesses in Meru. Clean, polished imagery that conveys competence and approachability.',
    shortDescription: 'Professional corporate photography for Meru\'s business leaders',
    heroImage: 'corporate-hero',
    coverImage: 'corporate-cover',
    featured: false,
    tags: ['corporate', 'business', 'professional', 'headshots'],
    images: [
      { id: 'co1', url: 'corporate-1', caption: 'Executive portraits' },
      { id: 'co2', url: 'corporate-2', caption: 'Team building event' },
      { id: 'co3', url: 'corporate-3', caption: 'Conference coverage' },
      { id: 'co4', url: 'corporate-4', caption: 'Office environment' },
    ]
  },
  {
    id: '6',
    title: 'Three Generations',
    slug: 'three-generations',
    category: 'family',
    mood: 'warm',
    location: 'Mitunguu',
    date: '2024-03-05',
    description: 'A beautiful family session spanning three generations. Capturing the bonds of love, legacy, and connection that define a family.',
    shortDescription: 'Heartwarming family portraits celebrating generational bonds',
    heroImage: 'family-hero',
    coverImage: 'family-cover',
    featured: false,
    tags: ['family', 'portrait', 'generations', 'love'],
    images: [
      { id: 'f1', url: 'family-1', caption: 'Grandparents with grandchildren' },
      { id: 'f2', url: 'family-2', caption: 'Candid family moments' },
      { id: 'f3', url: 'family-3', caption: 'The full family portrait' },
      { id: 'f4', url: 'family-4', caption: 'Children playing' },
    ]
  },
  {
    id: '7',
    title: 'Birthday Celebration',
    slug: 'birthday-celebration',
    category: 'event',
    mood: 'candid',
    location: 'Meru',
    date: '2024-02-10',
    description: 'A joyful birthday party filled with laughter, dancing, and precious moments. Capturing the energy and happiness of celebration.',
    shortDescription: 'Vibrant birthday celebration full of joy and memorable moments',
    heroImage: 'birthday-hero',
    coverImage: 'birthday-cover',
    featured: false,
    tags: ['birthday', 'celebration', 'event', 'party'],
    images: [
      { id: 'b1', url: 'birthday-1', caption: 'The birthday girl' },
      { id: 'b2', url: 'birthday-2', caption: 'Cake cutting ceremony' },
      { id: 'b3', url: 'birthday-3', caption: 'Dancing and celebration' },
      { id: 'b4', url: 'birthday-4', caption: 'Friends and family' },
    ]
  },
  {
    id: '8',
    title: 'Sunday Service',
    slug: 'sunday-service',
    category: 'event',
    mood: 'soft',
    location: 'Mitunguu Church',
    date: '2024-03-17',
    description: 'Documenting the spiritual heartbeat of our community. A Sunday service filled with worship, fellowship, and faith.',
    shortDescription: 'Capturing the spirit and community of Sunday worship',
    heroImage: 'church-hero',
    coverImage: 'church-cover',
    featured: false,
    tags: ['church', 'worship', 'community', 'faith'],
    images: [
      { id: 'ch1', url: 'church-1', caption: 'Worship and praise' },
      { id: 'ch2', url: 'church-2', caption: 'Community prayer' },
      { id: 'ch3', url: 'church-3', caption: 'The choir' },
      { id: 'ch4', url: 'church-4', caption: 'Fellowship' },
    ]
  }
];

// Helper functions
export const getFeaturedProjects = () => projects.filter(p => p.featured);
export const getProjectBySlug = (slug: string) => projects.find(p => p.slug === slug);
export const getProjectsByCategory = (category: string) => 
  projects.filter(p => p.category === category);
export const getProjectsByMood = (mood: string) => 
  projects.filter(p => p.mood === mood);
export const getProjectsByLocation = (location: string) => 
  projects.filter(p => p.location.toLowerCase().includes(location.toLowerCase()));
