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
      { name: 'React', usedIn: ['wms', 'ai-manufacturing-assistant', 'kpi-dashboard'] },
      { name: 'TypeScript', usedIn: ['wms'] },
      { name: 'JavaScript', usedIn: ['wms', 'ai-manufacturing-assistant', 'kpi-dashboard'] },
      { name: 'React Native · Expo', usedIn: ['wms'] },
      { name: 'HTML5' },
      { name: 'CSS3 / Tailwind CSS', usedIn: ['ai-manufacturing-assistant'] },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Services, APIs and the rules behind them.',
    items: [
      { name: 'Java · Spring Boot' },
      { name: 'C# · ASP.NET', usedIn: ['wms', 'ai-manufacturing-assistant'], context: 'Enterprise BPM platform' },
      { name: 'Python · FastAPI' },
      { name: 'REST APIs', usedIn: ['wms', 'ai-manufacturing-assistant'] },
    ],
  },
  {
    id: 'database',
    label: 'Database',
    description: 'Where correctness and performance are decided.',
    items: [
      { name: 'Microsoft SQL Server', usedIn: ['wms', 'ai-manufacturing-assistant'], context: 'Stored procedures & reporting' },
      { name: 'SQL', usedIn: ['wms', 'ai-manufacturing-assistant'], context: 'Stored procedures & reporting' },
      { name: 'Database design', usedIn: ['wms', 'ai-manufacturing-assistant'] },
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
      { name: 'Git · GitHub', usedIn: ['wms', 'ai-manufacturing-assistant'] },
      { name: 'Docker', usedIn: ['wms', 'ai-manufacturing-assistant'] },
      { name: 'GitHub Actions', usedIn: ['wms', 'ai-manufacturing-assistant'] },
      { name: 'IIS', context: 'Deployments' },
      { name: 'Claude AI', usedIn: ['wms'] },
      { name: 'Vitest · pytest', usedIn: ['wms', 'ai-manufacturing-assistant'] },
      { name: 'Playwright', usedIn: ['wms'] },
    ],
  },
]
