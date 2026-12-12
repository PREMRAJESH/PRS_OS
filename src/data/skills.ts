export interface Skill {
  name: string
  version?: string
}

export interface SkillGroup {
  category: string
  note: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    note: 'Day to day',
    skills: [
      { name: 'Python', version: '3.11' },
      { name: 'TypeScript', version: 'ES2023' },
      { name: 'Java', version: '17' },
      { name: 'C++', version: 'C++17' },
    ],
  },
  {
    category: 'Frontend',
    note: 'Interfaces',
    skills: [
      { name: 'React', version: '19' },
      { name: 'Next.js', version: '16' },
      { name: 'Tailwind CSS', version: '4' },
      { name: 'Framer Motion', version: '12' },
    ],
  },
  {
    category: 'Backend',
    note: 'Services & data',
    skills: [
      { name: 'Node.js', version: '22' },
      { name: 'FastAPI', version: '0.110' },
      { name: 'Firebase', version: '11' },
      { name: 'Supabase' },
    ],
  },
  {
    category: 'AI / ML',
    note: 'Models & inference',
    skills: [
      { name: 'TensorFlow', version: '2.18' },
      { name: 'PyTorch', version: '2.5' },
      { name: 'ONNX Runtime' },
      { name: 'Gemini API' },
    ],
  },
  {
    category: 'Tools',
    note: 'Shipping',
    skills: [
      { name: 'Git', version: '2.47' },
      { name: 'Docker', version: '26' },
      { name: 'Vercel' },
      { name: 'VS Code' },
    ],
  },
]