/**
 * Toolkit. No proficiency scores — each tool links to the case studies
 * (by slug) where it was actually used, so every claim has evidence.
 */

export interface Skill {
  name: string
  usedIn?: string[] // project slugs from projects.ts
  context?: string // where it is used when not in a public project
}

export interface SkillGroup {
  id: string
  label: string
  description: string
  items: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Interfaces that make complex data usable.',
    items: [
      { name: 'React', usedIn: ['mangalens-ai', 'wms'] },
      { name: 'TypeScript', usedIn: ['mangalens-ai', 'wms'] },
      { name: 'JavaScript', usedIn: ['wms'] },
      { name: 'React Native · Expo', usedIn: ['wms'] },
      { name: 'HTML5' },
      { name: 'CSS3 / Tailwind CSS', usedIn: ['mangalens-ai'] },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Services, APIs and the rules behind them.',
    items: [
      { name: 'Java · Spring Boot' },
      { name: 'C# · ASP.NET', usedIn: ['wms'], context: 'Enterprise BPM platform' },
      { name: 'Python · FastAPI', usedIn: ['mangalens-ai'] },
      { name: 'REST APIs', usedIn: ['mangalens-ai', 'wms'] },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    description: 'Where correctness and performance are decided.',
    items: [
      { name: 'Microsoft SQL Server', usedIn: ['wms'], context: 'Stored procedures & reporting' },
      { name: 'SQL', usedIn: ['wms'], context: 'Stored procedures & reporting' },
      { name: 'Database design', usedIn: ['wms'] },
      { name: 'Query optimization', context: 'Indexing & execution-plan analysis' },
    ],
  },
  {
    id: 'enterprise',
    label: 'Enterprise systems',
    description: 'How real organisations move work and data.',
    items: [
      { name: 'ERP', usedIn: ['wms'], context: 'ERP-linked reporting modules' },
      { name: 'BPM', context: 'Enterprise BPM platform maintenance' },
      { name: 'Workflow automation', usedIn: ['wms'], context: 'Approval workflows' },
      { name: 'System integration', context: 'ERP-linked modules' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & workflow',
    description: 'How the work gets shipped.',
    items: [
      { name: 'Git · GitHub', usedIn: ['mangalens-ai', 'wms'] },
      { name: 'Docker', usedIn: ['mangalens-ai', 'wms'] },
      { name: 'GitHub Actions', usedIn: ['wms'] },
      { name: 'IIS', context: 'Deployments' },
      { name: 'Claude AI', usedIn: ['mangalens-ai', 'wms'] },
      { name: 'Vitest · pytest', usedIn: ['mangalens-ai', 'wms'] },
      { name: 'Playwright', usedIn: ['wms'] },
    ],
  },
]
