import { eventFiles, speakerFiles, sponsorFiles } from 'virtual:abhyudaya-media';

export interface SpeakerProfile {
  id: string;
  filename: string;
  name: string;
  designation?: string;
  description?: string;
  imageUrl: string;
}

export interface SponsorLogo {
  id: string;
  filename: string;
  name: string;
  imageUrl: string;
}

export interface EventExperienceItem {
  id: string;
  filename: string;
  title: string;
  category: string;
  alt: string;
  imageUrl: string;
  desktopSpanClass: string;
  objectPositionClass: string;
  sortOrder: number;
}

function formatTitleFromFilename(filename: string): string {
  const stem = filename.replace(/^\d+[-_]?/, '').replace(/\.[^.]+$/, '');
  return stem
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Optional speaker metadata keyed by filename (without invented designations/bios).
 * Display names match the actual verified filenames in public/speakers/.
 */
const SPEAKER_OVERRIDES: Record<
  string,
  Partial<Pick<SpeakerProfile, 'name' | 'designation' | 'description'>>
> = {
  'radhanath-swami.png': { name: 'Radhanath Swami' },
  'lokanath-swami.png': { name: 'Lokanath Swami' },
  'guru-prasad-swami.png': { name: 'Guru Prasad Swami' },
  'bhakti-padma-saurabh-pracharak-swami.png': {
    name: 'Bhakti Padma Saurabh Pracharak Swami',
  },
  'gaur-gopal-das.png': { name: 'Gaur Gopal Das' },
  'gaurang-prabhu.png': { name: 'Gaurang Prabhu' },
  'amogh-lila-prabhu.png': { name: 'Amogh Lila Prabhu' },
  'sundar-gopal-prabhu.png': { name: 'Sundar Gopal Prabhu' },
};

const SPONSOR_NAME_OVERRIDES: Record<string, string> = {
  'gail.webp': 'GAIL (India) Limited',
  'gali.png': 'GAIL (India) Limited',
  'get-it-rent.webp': 'Get It Rent',
  'get-it-rent.png': 'Get It Rent',
  'indianoil.webp': 'IndianOil',
  'indianoil.png': 'IndianOil',
  'innovatiview.webp': 'Innovatiview',
  'innovatiview.png': 'Innovatiview',
  'nhpc.webp': 'NHPC Limited',
  'nhpc.png': 'NHPC Limited',
  'oil-india.webp': 'Oil India Limited',
  'ongc.webp': 'ONGC',
  'paisalo.webp': 'Paisalo Digital',
  'pfc.webp': 'Power Finance Corporation',
  'sudhir.webp': 'Sudhir',
};

const EVENT_EXPERIENCE_CONFIG: Record<
  string,
  Omit<EventExperienceItem, 'id' | 'filename' | 'imageUrl'>
> = {
  '01-bhajan.webp': {
    title: 'Largest-Ever Bhajan Jamming',
    category: 'Collective Evening Rhythm',
    alt: 'Thousands of young devotees gathered outdoors at night under glowing canopy lights for collective bhajan jamming',
    desktopSpanClass: 'col-span-1',
    objectPositionClass: 'object-center',
    sortOrder: 1,
  },
  '02-drama.webp': {
    title: 'Live Cultural Dramas',
    category: 'Stage & Storytelling',
    alt: 'Dramatic stage play bringing epic Bhagavad-gita moments alive with vibrant traditional costumes',
    desktopSpanClass: 'col-span-1',
    objectPositionClass: 'object-top',
    sortOrder: 2,
  },
  '03-kirtan.webp': {
    title: 'Electrifying Live Kirtans',
    category: 'High-Energy Devotion',
    alt: 'Youth crowd raising hands in joyful celebration during an electrifying live kirtan performance',
    desktopSpanClass: 'col-span-1',
    objectPositionClass: 'object-center',
    sortOrder: 3,
  },
  '04-gwr.webp': {
    title: 'Guinness World Record Attempt',
    category: 'Historic Anti-Drug Pledge',
    alt: 'Official Guinness World Records anti-drug pledge ceremony on stage with leaders and youth pledges',
    desktopSpanClass: 'col-span-1',
    objectPositionClass: 'object-[center_25%]',
    sortOrder: 4,
  },
  '05-leaders.webp': {
    title: 'Hear from Eminent Mentors',
    category: 'Timeless Wisdom',
    alt: 'Intimate spiritual dialogue with young seekers listening closely to timeless life wisdom',
    desktopSpanClass: 'col-span-1',
    objectPositionClass: 'object-top',
    sortOrder: 5,
  },
  '06-iskcon.webp': {
    title: 'Senior ISKCON Leaders',
    category: 'Guided by Saints',
    alt: 'Gathering of respected senior ISKCON spiritual leaders united to bless and guide youth',
    desktopSpanClass: 'col-span-1',
    objectPositionClass: 'object-[center_30%]',
    sortOrder: 6,
  },
  '07-dinner.webp': {
    title: 'Youth Connections & Prasadam',
    category: 'Warm Hospitality',
    alt: 'Smiling youth friends sharing festive prasadam and meaningful conversations together',
    desktopSpanClass: 'col-span-1',
    objectPositionClass: 'object-[center_30%]',
    sortOrder: 7,
  },
  '08-gift.webp': {
    title: 'A Special Gift for Every Guest',
    category: 'Carry the Wisdom Home',
    alt: 'Gift-boxed Bhagavad Gita wrapped with a red satin ribbon alongside marigolds and a brass diya',
    desktopSpanClass: 'col-span-1',
    objectPositionClass: 'object-center',
    sortOrder: 8,
  },
};

export const SPEAKERS: SpeakerProfile[] = speakerFiles.map((filename) => {
  const override = SPEAKER_OVERRIDES[filename] || {};
  return {
    id: filename,
    filename,
    name: override.name || formatTitleFromFilename(filename),
    designation: override.designation,
    description: override.description,
    imageUrl: `/speakers/${encodeURIComponent(filename)}`,
  };
});

export const SPONSORS: SponsorLogo[] = sponsorFiles.map((filename) => ({
  id: filename,
  filename,
  name: SPONSOR_NAME_OVERRIDES[filename] || formatTitleFromFilename(filename),
  imageUrl: `/sponsors/${encodeURIComponent(filename)}`,
}));

export const EVENT_EXPERIENCES: EventExperienceItem[] = eventFiles
  .map((filename, index) => {
    const config = EVENT_EXPERIENCE_CONFIG[filename];
    const fallbackTitle = formatTitleFromFilename(filename);
    return {
      id: filename,
      filename,
      title: config?.title || fallbackTitle,
      category: config?.category || 'Festival Highlight',
      alt: config?.alt || `${fallbackTitle} at Abhyudaya 2027`,
      imageUrl: `/events/${encodeURIComponent(filename)}`,
      desktopSpanClass: config?.desktopSpanClass || 'lg:col-span-2',
      objectPositionClass: config?.objectPositionClass || 'object-center',
      sortOrder: config?.sortOrder ?? 100 + index,
    };
  })
  .sort((a, b) => a.sortOrder - b.sortOrder);
