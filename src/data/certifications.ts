export interface CertificationItem {
  id: string;
  title: string;
  provider: string;
  category: string;
}

export interface ActivityItem {
  id: string;
  title: string;
  type: string;
}

export const certifications: CertificationItem[] = [
  {
    id: 'ms-genai',
    title: 'Introduction to Generative AI and Agents',
    provider: 'Microsoft',
    category: 'Generative AI',
  },
  {
    id: 'ms-azure',
    title: 'Microsoft Azure: Industry Readiness Bootcamp',
    provider: 'Microsoft',
    category: 'Cloud Foundations',
  },
  {
    id: 'anthropic-claude',
    title: 'Claude 101',
    provider: 'Anthropic',
    category: 'AI Literacy',
  },
];

export const activities: ActivityItem[] = [
  {
    id: 'devclash',
    title: 'DevClash 24-Hour Hackathon',
    type: 'Hackathon',
  },
  {
    id: 'adobe-hack',
    title: 'Adobe University Hackathon',
    type: 'Hackathon',
  },
  {
    id: 'devchef',
    title: 'DevChef DSA Competition',
    type: 'Competitive Programming',
  },
];

export const profile = {
  fullName: 'Pranjali Anil Gitte',
  displayName: 'Pranjali Gitte',
  roleLabel: 'COMPUTER ENGINEERING • DEVELOPER',
  tagline: 'Curiosity meets code.',
  status: 'Currently exploring Backend Engineering, Generative AI & Machine Learning.',
  heroDescription:
    "I'm a Computer Engineering student who enjoys turning ideas into functional digital experiences. From building backend systems to experimenting with AI-powered applications, I love learning, creating and solving problems through technology.",
  aboutIntro:
    "I'm interested in the intersection of software engineering, automation and intelligent systems. I enjoy understanding how things work, building practical solutions and exploring technologies that turn ideas into useful applications.",
  education: {
    degree: 'B.E. Computer Engineering',
    institution: 'Dr. D. Y. Patil Institute of Technology, Pimpri, Pune',
    period: '2024–2028',
    cgpa: '8.97 / 10',
  },
  contact: {
    email: 'pranjali.gitte@gmail.com',
    linkedin: 'https://www.linkedin.com/in/pranjali-gitte-788851329/',
    github: 'https://github.com/pranjaligitte',
    location: 'Pune, Maharashtra, India',
  },
};
