export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    subtitle: 'Foundational languages across backend, automation & analytics',
    items: ['Python', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    subtitle: 'Responsive editorial interfaces & component architectures',
    items: ['React.js', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend Development',
    subtitle: 'RESTful services, validation schemas & server workflows',
    items: ['Node.js', 'Fastify', 'Flask', 'REST APIs'],
  },
  {
    id: 'ai-ml',
    index: '04',
    title: 'AI & Machine Learning',
    subtitle: 'Intelligent workflows, LLM integration & predictive modeling',
    items: ['Generative AI', 'Gemini API', 'Scikit-learn', 'Linear Regression'],
  },
  {
    id: 'data',
    index: '05',
    title: 'Data Analysis & Visualization',
    subtitle: 'Turning raw records into clear patterns & visual insights',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Data Analysis', 'Data Visualization'],
  },
  {
    id: 'databases',
    index: '06',
    title: 'Databases',
    subtitle: 'Relational schemas, document models & typed ORM layers',
    items: ['MySQL', 'MongoDB', 'PostgreSQL', 'Prisma ORM'],
  },
  {
    id: 'tools',
    index: '07',
    title: 'Tools & Technologies',
    subtitle: 'Version control, containers, browser automation & cloud hosting',
    items: ['Git', 'GitHub', 'Docker', 'Playwright', 'Render', 'Neon'],
  },
];
