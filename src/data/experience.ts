export interface Role {
  title: string
  org: string
  context: string
  period: string
  location: string
  points: string[]
  stack: string[]
}

export const experience: Role[] = [
  {
    title: 'Software Engineer',
    org: 'Lac Ty Company Limited',
    context: 'Manufacturing industry · Enterprise BPM & internal systems',
    period: '05/2025 — Present',
    location: 'Ho Chi Minh City',
    points: [
      'Develop and maintain internal business applications on an enterprise BPM platform.',
      'Support ERP, BPM, HR and production-related systems, including customised reporting for procurement and production.',
      'Design and tune SQL Server stored procedures using indexing and execution-plan analysis.',
      'Analyse business requirements and translate them into workflow improvements and system integrations.',
      'Troubleshoot production issues through root-cause analysis and support end users.',
      'Take part in the full delivery cycle: requirement review, unit testing, UAT support and deployment across DEV / TEST / PROD.',
    ],
    stack: ['C#', 'ASP.NET', 'SQL Server', 'BPM', 'ERP', 'IIS'],
  },
]
