// Demo content lifted from the Figma frames. Everything here is for show — no backend.

export type Graduate = {
  slug: string
  name: string
  department: string
  faculty?: string
  year: number
  image: string
}

export const featured = {
  slug: 'chinedu-okafor',
  name: 'Chinedu Okafor',
  nickname: 'Chi-Chi',
  university: 'University of Lagos',
  universityShort: 'unilag',
  year: 2024,
  faculty: 'Social Sciences & Arts',
  department: 'History & Strategic Studies',
  quote:
    'The archive is not just a collection of the past, but a map for the future. I leave these halls with a heart full of stories and eyes set on horizons yet unseen.',
  mostLikelyTo:
    'Become a Permanent Secretary before the age of 40 and publish a definitive history of the Delta region.',
  headed:
    'Next stop: The Graduate Institute in Geneva for International Relations. My goal is to work at the intersection of cultural heritage and global diplomacy.',
  shoutouts: [
    { name: 'Amara K.', text: 'The midnight tea sessions in the library kept me sane. To the strongest researcher I know!' },
    { name: 'Tunde Williams', text: "We survived Professor Adeyemi's exams. Africa isn't ready for what you're bringing!" },
  ],
  socials: { linkedin: 'nedu-o', instagram: 'archived_nedu', x: 'okafor_writes' },
  image: 'chinedu-portrait',
}

export const graduates: Graduate[] = [
  { slug: 'adebisi-olatunde', name: 'Adebisi Olatunde', department: 'Faculty of Law', faculty: 'Law', year: 2025, image: 'grad-adebisi' },
  { slug: 'chidi-okoro', name: 'Chidi Okoro', department: 'Electrical Engineering', faculty: 'Engineering', year: 2025, image: 'grad-chidi' },
  { slug: 'fatima-yusuf', name: 'Fatima Yusuf', department: 'Computer Science', faculty: 'Science', year: 2025, image: 'grad-fatima' },
  { slug: 'emeka-azikiwe', name: 'Emeka Azikiwe', department: 'Business Admin', faculty: 'Management Sciences', year: 2024, image: 'grad-emeka' },
  { slug: 'ifeoma-nwachukwu', name: 'Ifeoma Nwachukwu', department: 'College of Medicine', faculty: 'Medicine', year: 2024, image: 'grad-ifeoma' },
  { slug: 'samuel-adeyemi', name: 'Samuel Adeyemi', department: 'Mass Communication', faculty: 'Social Sciences', year: 2023, image: 'grad-samuel' },
]

export const spotlight = {
  lead: {
    name: 'Adebayo Oluwaseun',
    year: 2023,
    quote: 'Architecture is the art of telling stories through stone and light. ClassBook keeps my story alive.',
    meta: 'University of Lagos • B.Sc Architecture',
    image: 'spotlight-adebayo',
  },
  members: [
    { name: 'Nia Jallow', meta: 'Unizik • Economics', image: 'spotlight-member-a' },
    { name: 'Zainab Al-Farsi', meta: 'Uni Ibadan • Medicine', image: 'spotlight-member-b' },
    { name: 'Nia Jallow', meta: 'Uni Abu • Economics', image: 'spotlight-member-a' },
    { name: 'Nia Jallow', meta: 'Elizade • Economics', image: 'spotlight-member-a' },
  ],
}

export const me = { name: 'Julian Vance', title: 'Valedictorian ’24', first: 'Julian', avatar: 'avatar-julian', header: 'avatar-header' }

export const nudges = [
  {
    id: 'n1',
    name: 'Julian Carter',
    when: '2 hours ago',
    dept: 'Creative Writing',
    tag: 'Class of 24',
    image: 'nudge-julian-carter',
    isNew: true,
    text: 'Hey! I was just rereading that piece you wrote for the literary magazine in our second year. It still holds up so well. Hope the transition to New York is going smoothly don’t let the city change that voice of yours.',
  },
  {
    id: 'n2',
    name: 'Elena Rossi',
    when: 'Yesterday, 14:32',
    dept: 'Fine Arts',
    tag: 'Class of 24',
    image: 'nudge-elena-rossi',
    text: 'Thinking about that final project marathon in the studio. We wouldn’t have survived without that terrible coffee machine. Miss those late-night art theories!',
  },
  {
    id: 'n3',
    name: 'Marcus Thorne',
    when: 'Jan 12, 2024',
    dept: 'Philosophy',
    tag: 'Alumnus',
    image: 'nudge-marcus-thorne',
    quote: true,
    text: 'Found our old class photo today. We all looked so much younger and way more certain about the future. Hope you’re doing well, friend.',
  },
] as const

export const universities = [
  'University of Lagos',
  'University of Ibadan',
  'Nnamdi Azikiwe University',
  'Ahmadu Bello University',
  'Obafemi Awolowo University',
  'University of Nigeria, Nsukka',
  'Covenant University',
  'Elizade University',
]

export const faculties = ['Engineering', 'Law', 'Medicine', 'Science', 'Social Sciences', 'Arts', 'Management Sciences', 'Education']
