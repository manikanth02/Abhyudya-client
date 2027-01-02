export interface EventScheduleItem {
  id: string;
  title: string;
  startTime: string;
  endTime?: string;
  description: string;
  speaker?: string;
  category?: string;
}

export interface EventFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EventConfig {
  eventName: string;
  tagline: string;
  registrationRoute: string;
  dateLabel: string;
  dayOfWeek: string;
  startTime: string;
  endTime?: string;
  reportingTime?: string;
  admissionLabel: string;
  venueName: string;
  addressLines: string[];
  fullAddress: string;
  city: string;
  state: string;
  postalCode?: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  coordinates?: { lat: number; lng: number };
  organizer: {
    name: string;
    shortName: string;
    subtitle: string;
    supportNote: string;
    instagramUrl?: string;
    instagramHandle?: string;
  };
  contact: {
    email?: string;
    phone?: string;
    whatsapp?: string;
  };
  schedule: EventScheduleItem[];
  scheduleNotice: string;
  faqs: EventFaqItem[];
}

/**
 * Centralized source of truth for Abhyudaya 2027 public event details.
 * Update details here and all sections of the Event Information page update automatically.
 */
export const EVENT_CONFIG: EventConfig = {
  eventName: 'Abhyudaya 2027',
  tagline: 'Naye Kal Ka Yuva Sankalp',
  registrationRoute: '/register',
  dateLabel: '6 February 2027',
  dayOfWeek: 'Saturday',
  startTime: '3:00 PM Onwards',
  endTime: undefined,
  reportingTime: undefined,
  admissionLabel: 'Free Entry • Digital QR Pass',
  venueName: 'CIDCO Ground',
  addressLines: ['CIDCO Ground, Kharghar', 'Navi Mumbai, Maharashtra'],
  fullAddress: 'CIDCO Ground, Kharghar, Navi Mumbai, Maharashtra',
  city: 'Navi Mumbai',
  state: 'Maharashtra',
  postalCode: undefined,
  googleMapsUrl: 'https://maps.google.com/?q=CIDCO+Ground+Kharghar+Navi+Mumbai',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=CIDCO%20Ground%2C%20Kharghar%2C%20Navi%20Mumbai&t=&z=15&ie=UTF8&iwloc=&output=embed',
  coordinates: undefined,
  organizer: {
    name: 'ISKCON Navi Mumbai / IIYC',
    shortName: 'ISKCON Navi Mumbai',
    subtitle: 'IIYC Youth Wing — Youth Transformation & Nasha Mukti Movement',
    supportNote:
      'On-event day, Seva Volunteers are stationed across CIDCO Ground entry gates and registration desks to assist participants with check-in, QR passes, prasadam, and gifts.',
    instagramUrl: 'https://www.instagram.com/',
    instagramHandle: '@abhyuday.youth',
  },
  // Populate verified email/phone/WhatsApp here when published by the organizing committee
  contact: {
    email: undefined,
    phone: undefined,
    whatsapp: undefined,
  },
  // Official timed sessions will display as a timeline once added here
  schedule: [],
  scheduleNotice:
    'The detailed session-by-session timeline is being finalised by the organizing committee and will be published here ahead of Saturday, 6 February 2027 (3:00 PM onwards).',
  faqs: [
    {
      id: 'where-organized',
      question: 'Where is Abhyudaya organized?',
      answer:
        'Abhyudaya 2027 is organized at CIDCO Ground, Kharghar, Navi Mumbai, Maharashtra by ISKCON Navi Mumbai / IIYC.',
    },
    {
      id: 'when-reach',
      question: 'When should I reach the venue?',
      answer:
        'The event begins at 3:00 PM onwards on Saturday, 6 February 2027. Arriving slightly before 3:00 PM with your Digital QR Pass ready makes entry check-in quick and smooth.',
    },
    {
      id: 'is-free',
      question: 'Is registration free?',
      answer:
        'Yes. Entry to Abhyudaya 2027 is completely free for all registered participants with a valid Digital QR Entry Pass generated upon registration.',
    },
    {
      id: 'what-to-bring',
      question: 'What should I bring to the event?',
      answer:
        'Please keep your Abhyudaya 2027 Digital QR Entry Pass saved or downloaded on your phone (or printed) so scanning at CIDCO Ground works smoothly even on crowded mobile networks.',
    },
    {
      id: 'attend-with-friends',
      question: 'Can I attend with my friends?',
      answer:
        'Yes. Each friend should register individually so every attendee receives their own unique Registration ID and personal QR Pass—you can also share your personal referral link from your dashboard.',
    },
    {
      id: 'need-assistance',
      question: 'Whom should I contact if I need assistance?',
      answer:
        'Official support channels from ISKCON Navi Mumbai / IIYC are listed in the Contact & Assistance section on this page. On event day, Seva Volunteers at the CIDCO Ground entry gates and help desks will be available to assist you directly.',
    },
  ],
};
