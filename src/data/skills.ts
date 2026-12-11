export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'security-domains',
    title: 'Security Domains',
    description: 'Core cybersecurity domains practiced across internships and controlled lab assessments.',
    items: [
      'Network Security',
      'Web Application Security',
      'SQL Injection',
      'Network Scanning',
      'Traffic Analysis',
      'Vulnerability Assessment (Basic)',
    ],
  },
  {
    id: 'security-tools',
    title: 'Security Tools',
    description: 'Security utilities used for network reconnaissance, packet inspection, password auditing, and controlled lab exercises.',
    items: ['Nmap', 'Wireshark', 'John the Ripper', 'BeEF'],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Languages used for foundational programming and writing custom network utilities.',
    items: ['Python', 'C'],
  },
  {
    id: 'operating-systems',
    title: 'Operating Systems',
    description: 'Environments used for daily development, security testing, and virtualized lab practice.',
    items: ['Kali Linux', 'Windows'],
  },
  {
    id: 'platforms',
    title: 'Platforms & Workflow',
    description: 'Platforms used for hands-on security challenges, version control, and documentation.',
    items: ['TryHackMe', 'GitHub'],
  },
];
