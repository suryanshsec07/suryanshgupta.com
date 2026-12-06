export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  description: string;
}

export const certifications: CertificationItem[] = [
  {
    id: 'cnsf',
    title: 'Certified Network Security Fundamentals (CNSF)',
    issuer: 'Red Team Leaders',
  },
  {
    id: 'thm-pre-security',
    title: 'Pre-Security',
    issuer: 'TryHackMe',
  },
  {
    id: 'tata-forage',
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Tata (Forage)',
  },
  {
    id: 'cisco-intro-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
  },
  {
    id: 'codesquadz-python',
    title: 'Programming in Python',
    issuer: 'CodeSquadz',
  },
];

export const achievements: AchievementItem[] = [
  {
    id: 'thm-practice',
    title: 'TryHackMe — Top 20% & Hands-On Lab Practice',
    context: 'TryHackMe Platform',
    description:
      'Actively practicing offensive and defensive lab modules covering network scanning, enumeration, privilege escalation, and basic exploitation.',
  },
  {
    id: 'google-recognition',
    title: 'Certificate of Recognition — Google Student Ambassador',
    context: 'Google · May 2026 – October 2026',
    description:
      'Recognized for campus representation, organizing workshops, and running live Google Gemini demonstrations for fellow students.',
  },
];
