/**
 * Central profile configuration.
 * Every personal fact on the site comes from this file (or the sibling data files).
 * Set a value to `null` to hide the matching UI instead of showing a placeholder.
 */

export type Availability = 'open' | 'limited' | 'closed'

export interface Profile {
  name: string
  shortName: string
  handle: string
  title: string
  location: string
  timezone: string // IANA zone used by the live clock
  timezoneLabel: string
  availability: Availability
  headline: [string, string]
  statement: string
  email: string
  github: string
  linkedin: string | null
  resumeUrl: string | null // e.g. './resume.pdf' once a PDF is placed in /public
  siteUrl: string
}

export const profile: Profile = {
  name: 'Nguyễn Vinh Khang',
  shortName: 'Vinh Khang',
  handle: 'VihKag',
  title: 'Software Engineer',
  location: 'Ho Chi Minh City, Vietnam',
  timezone: 'Asia/Ho_Chi_Minh',
  timezoneLabel: 'UTC+7',
  availability: 'open',
  headline: ['Building ideas into', 'systems that work.'],
  statement:
    'Software Engineer focused on building practical, scalable, and thoughtful digital solutions.',
  email: 'nvkhang191@gmail.com',
  github: 'https://github.com/VihKag',
  linkedin: null,
  resumeUrl: null,
  siteUrl: 'https://vihkag.github.io/portfolio/',
}

export const availabilityLabel: Record<Availability, string> = {
  open: 'Open to opportunities',
  limited: 'Selectively available',
  closed: 'Not available right now',
}

export const about = {
  title: ['I think in systems.', 'I build with purpose.'],
  intro: [
    'I am a software engineer working on internal business systems in the manufacturing industry — BPM workflows, ERP-linked reporting and the SQL Server logic underneath them.',
    'Day to day that means reading real business processes, finding where the data and the approvals actually flow, and turning that into software people across departments can rely on.',
    'I also build complete systems for the same domain: a warehouse management system with a handheld scanner app, a production KPI dashboard, and an AI assistant that answers factory questions in Vietnamese with read-only, permission-checked SQL. I like to understand a problem fully before choosing the technology.',
  ],
  philosophy:
    'Good software is not just about making things work. It is about understanding the problem, designing the right solution, and building something that remains useful over time.',
  principles: [
    {
      id: '01',
      title: 'Think before building',
      body: 'Understand the business problem before choosing the technology.',
    },
    {
      id: '02',
      title: 'Simplicity over complexity',
      body: 'Build maintainable solutions that solve real problems.',
    },
    {
      id: '03',
      title: 'Continuous improvement',
      body: 'Learn, experiment, measure, and improve.',
    },
  ],
}

export const education = {
  degree: 'B.Sc. Information Technology',
  school: 'Ho Chi Minh City University of Technology and Education (HCMUTE)',
  period: '10/2020 — 01/2025',
}

export const certifications = [
  { name: 'Big Data and Machine Learning Fundamentals', issuer: 'Google Cloud' },
  { name: 'Core Infrastructure Fundamentals', issuer: 'Google Cloud' },
]
