export interface CapabilityGroup {
  label: string
  tools: string[]
}

export const capabilities: CapabilityGroup[] = [
  { label: 'Frontend', tools: ['JavaScript', 'TypeScript', 'React', 'Vue.js 3'] },
  { label: 'State', tools: ['Pinia', 'Redux Toolkit'] },
  { label: 'Backend', tools: ['Node.js', 'Express'] },
  { label: 'APIs', tools: ['REST', 'Axios'] },
  { label: 'Other', tools: ['Git', 'GitHub', 'Firebase', 'HTML', 'CSS'] },
]
