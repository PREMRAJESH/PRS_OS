export type ThemeId =
  | 'ai-lab'
  | 'matrix'
  | 'minimal'
  | 'cyber'
  | 'synthwave'
  | 'ubuntu'
  | 'daylight'
  | 'linen'
  | 'meadow'
  | 'mist'

export type ThemeMode = 'dark' | 'light'

export interface ThemeDefinition {
  id: ThemeId
  name: string
  mode: ThemeMode
  twin: ThemeId
  description: string
  swatches: [string, string, string]
  metaColor: string
  vars: {
    '--bg': string
    '--surface': string
    '--text': string
    '--muted': string
    '--accent': string
    '--accent-2': string
    '--border': string
    '--shadow': string
    '--shelf-wood': string
    '--paper': string
  }
}

export const THEMES: ThemeDefinition[] = [
  // ── Dark Themes ──
  {
    id: 'ai-lab',
    name: 'Ember',
    mode: 'dark',
    twin: 'daylight',
    description: 'Warm charcoal with amber highlights.',
    swatches: ['#151310', '#d99a5b', '#88b39a'],
    metaColor: '#151310',
    vars: {
      '--bg': '#151310',
      '--surface': '#1e1b17',
      '--text': '#f4ede2',
      '--muted': '#a39888',
      '--accent': '#d99a5b',
      '--accent-2': '#88b39a',
      '--border': 'rgba(244, 237, 226, 0.10)',
      '--shadow': 'rgba(0, 0, 0, 0.55)',
      '--shelf-wood': '#2a1d14',
      '--paper': '#1b1814',
    },
  },
  {
    id: 'minimal',
    name: 'Paper',
    mode: 'dark',
    twin: 'daylight',
    description: 'Neutral graphite, ivory highlights.',
    swatches: ['#141414', '#e5e0d8', '#9a958d'],
    metaColor: '#141414',
    vars: {
      '--bg': '#141414',
      '--surface': '#1c1c1c',
      '--text': '#f2efe9',
      '--muted': '#9a958d',
      '--accent': '#e5e0d8',
      '--accent-2': '#a39e96',
      '--border': 'rgba(242, 239, 233, 0.10)',
      '--shadow': 'rgba(0, 0, 0, 0.55)',
      '--shelf-wood': '#241e19',
      '--paper': '#1a1917',
    },
  },
  {
    id: 'cyber',
    name: 'Clay',
    mode: 'dark',
    twin: 'linen',
    description: 'Umber base with terracotta.',
    swatches: ['#241c17', '#c98a63', '#d6b98c'],
    metaColor: '#241c17',
    vars: {
      '--bg': '#241c17',
      '--surface': '#2d231d',
      '--text': '#f3ebe3',
      '--muted': '#b2a193',
      '--accent': '#c98a63',
      '--accent-2': '#d6b98c',
      '--border': 'rgba(243, 235, 227, 0.11)',
      '--shadow': 'rgba(10, 6, 4, 0.55)',
      '--shelf-wood': '#312118',
      '--paper': '#28201a',
    },
  },
  {
    id: 'matrix',
    name: 'Moss',
    mode: 'dark',
    twin: 'meadow',
    description: 'Deep forest slate with sage.',
    swatches: ['#111915', '#8ab89b', '#c6d69b'],
    metaColor: '#111915',
    vars: {
      '--bg': '#111915',
      '--surface': '#18231d',
      '--text': '#eaf2ec',
      '--muted': '#8ea596',
      '--accent': '#8ab89b',
      '--accent-2': '#c6d69b',
      '--border': 'rgba(234, 242, 236, 0.10)',
      '--shadow': 'rgba(4, 10, 6, 0.55)',
      '--shelf-wood': '#221f18',
      '--paper': '#16201a',
    },
  },
  {
    id: 'synthwave',
    name: 'Slate',
    mode: 'dark',
    twin: 'mist',
    description: 'Cool graphite and steel blue.',
    swatches: ['#191f26', '#9bbad4', '#93bfc0'],
    metaColor: '#191f26',
    vars: {
      '--bg': '#191f26',
      '--surface': '#212932',
      '--text': '#ecf1f6',
      '--muted': '#96a4b3',
      '--accent': '#9bbad4',
      '--accent-2': '#93bfc0',
      '--border': 'rgba(236, 241, 246, 0.10)',
      '--shadow': 'rgba(6, 10, 16, 0.55)',
      '--shelf-wood': '#23201d',
      '--paper': '#1e252d',
    },
  },
  {
    id: 'ubuntu',
    name: 'Dusk',
    mode: 'dark',
    twin: 'linen',
    description: 'Plum graphite with rosewood.',
    swatches: ['#1b151c', '#d49ab5', '#d9b589'],
    metaColor: '#1b151c',
    vars: {
      '--bg': '#1b151c',
      '--surface': '#251d27',
      '--text': '#f4ecf2',
      '--muted': '#ad9ba8',
      '--accent': '#d49ab5',
      '--accent-2': '#d9b589',
      '--border': 'rgba(244, 236, 242, 0.10)',
      '--shadow': 'rgba(10, 5, 12, 0.55)',
      '--shelf-wood': '#291c1e',
      '--paper': '#211a22',
    },
  },

  // ── Light Themes ──
  {
    id: 'daylight',
    name: 'Daylight',
    mode: 'light',
    twin: 'ai-lab',
    description: 'Warm white with ink text and amber.',
    swatches: ['#faf7f2', '#b86b23', '#3b6e57'],
    metaColor: '#faf7f2',
    vars: {
      '--bg': '#faf7f2',
      '--surface': '#f1ece3',
      '--text': '#1c1814',
      '--muted': '#63594d',
      '--accent': '#b86b23',
      '--accent-2': '#3b6e57',
      '--border': 'rgba(28, 24, 20, 0.12)',
      '--shadow': 'rgba(28, 24, 20, 0.12)',
      '--shelf-wood': '#cfa97e',
      '--paper': '#fffdf9',
    },
  },
  {
    id: 'linen',
    name: 'Linen',
    mode: 'light',
    twin: 'cyber',
    description: 'Cream paper with terracotta.',
    swatches: ['#f8f3ec', '#a85734', '#7a6242'],
    metaColor: '#f8f3ec',
    vars: {
      '--bg': '#f8f3ec',
      '--surface': '#efe6da',
      '--text': '#241b15',
      '--muted': '#6b5a4e',
      '--accent': '#a85734',
      '--accent-2': '#7a6242',
      '--border': 'rgba(36, 27, 21, 0.12)',
      '--shadow': 'rgba(36, 27, 21, 0.12)',
      '--shelf-wood': '#d4b28c',
      '--paper': '#fdfaf5',
    },
  },
  {
    id: 'meadow',
    name: 'Meadow',
    mode: 'light',
    twin: 'matrix',
    description: 'Pale sage-white with deep olive.',
    swatches: ['#f3f7f4', '#3b6e52', '#647533'],
    metaColor: '#f3f7f4',
    vars: {
      '--bg': '#f3f7f4',
      '--surface': '#e7efe9',
      '--text': '#152019',
      '--muted': '#516658',
      '--accent': '#3b6e52',
      '--accent-2': '#647533',
      '--border': 'rgba(21, 32, 25, 0.12)',
      '--shadow': 'rgba(21, 32, 25, 0.11)',
      '--shelf-wood': '#c9b393',
      '--paper': '#fbfdfb',
    },
  },
  {
    id: 'mist',
    name: 'Mist',
    mode: 'light',
    twin: 'synthwave',
    description: 'Cool blue-white with steel blue.',
    swatches: ['#f3f6fa', '#2f6594', '#2e787a'],
    metaColor: '#f3f6fa',
    vars: {
      '--bg': '#f3f6fa',
      '--surface': '#e7edf4',
      '--text': '#161e26',
      '--muted': '#536270',
      '--accent': '#2f6594',
      '--accent-2': '#2e787a',
      '--border': 'rgba(22, 30, 38, 0.12)',
      '--shadow': 'rgba(22, 30, 38, 0.11)',
      '--shelf-wood': '#cbb8a1',
      '--paper': '#fbfcfe',
    },
  },
]

export function getThemeById(id: ThemeId | string): ThemeDefinition {
  return THEMES.find((t) => t.id === id) ?? THEMES[0]
}
