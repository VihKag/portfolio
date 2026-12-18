/**
 * Other work — interests and earlier projects from public repositories.
 */

export const interests = [
  'Artificial Intelligence',
  'Automation',
  'Developer tools',
  'System architecture',
  'UI/UX experimentation',
  'Productivity applications',
  'Exploring new technologies',
]

export interface Experiment {
  id: string
  name: string
  note: string
  stack: string[]
  year: string
  href: string
}

export const experiments: Experiment[] = [
  {
    id: 'EXP-01',
    name: 'MessageApp',
    note: 'Mobile chat app with channels, threads and friend requests, plus a small Express token server.',
    stack: ['React Native', 'Expo', 'Stream Chat', 'Express'],
    year: '2024',
    href: 'https://github.com/VihKag/MessageApp',
  },
  {
    id: 'EXP-02',
    name: 'Bookstore Website',
    note: 'Team project: ASP.NET back end with a repository/service layer and a React front end.',
    stack: ['C#', 'ASP.NET', 'SQL', 'React'],
    year: '2023',
    href: 'https://github.com/VihKag/Bookstore-Website',
  },
  {
    id: 'EXP-03',
    name: 'Android ML',
    note: 'Android app running on-device computer vision through OpenCV camera views.',
    stack: ['Android', 'Java', 'OpenCV'],
    year: '2023',
    href: 'https://github.com/VihKag/AndroidML_project',
  },
]
