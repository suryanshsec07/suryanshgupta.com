export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: string;
  duration: string;
  location: string;
  isCurrent?: boolean;
  responsibilities: string[];
  tools: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'uptoskills',
    role: 'CyberSecurity Intern',
    organization: 'UptoSkills',
    type: 'Internship',
    duration: 'December 2026 – Present',
    location: 'Remote',
    isCurrent: true,
    responsibilities: [
      'Applying core cybersecurity concepts to hands-on tasks and practical scenarios.',
    ],
    tools: ['Network Security', 'Security Fundamentals'],
  },
  {
    id: 'campus-connect',
    role: 'Mentor',
    organization: 'Campus Connect',
    type: 'Freelance',
    duration: 'November 2026 – Present',
    location: 'Remote',
    isCurrent: true,
    responsibilities: [
      'Conduct 1:1 mentorship sessions for incoming juniors at Ajay Kumar Garg Engineering College.',
      'Share candid guidance on academics, placements, campus coding culture, and hostel life.',
    ],
    tools: ['Mentoring', 'Student Guidance'],
  },
  {
    id: 'networkwalks',
    role: 'Cybersecurity Intern',
    organization: 'Networkwalks IT Solutions & Training',
    type: 'Internship',
    duration: 'October 2026 – November 2026',
    location: 'Remote',
    responsibilities: [
      'Practiced reconnaissance, network analysis, and web application security in guided labs.',
      'Assessed the simulated MediRoza General Hospital web application for SQL Injection, authentication flaws, exposed directories, and sensitive information disclosure.',
      'Observed how common web security gaps affect real applications and data protection.',
    ],
    tools: ['Web Application Security', 'Reconnaissance', 'Network Analysis', 'SQL Injection'],
  },
  {
    id: 'google-ambassador',
    role: 'Google Gemini Student Ambassador',
    organization: 'Google',
    type: 'Campus Program',
    duration: 'May 2026 – October 2026',
    location: 'Remote',
    responsibilities: [
      'Represented Google Gemini on campus, introducing students and faculty to AI tools for learning and productivity.',
      'Organized workshops and live demonstrations showing practical uses of Gemini.',
      'Acted as a campus point of contact for students interested in Google AI tools.',
    ],
    tools: ['Technical Communication', 'Live Demonstrations', 'Community Outreach'],
  },
  {
    id: 'vois-edunet',
    role: 'Cybersecurity Virtual Intern',
    organization: 'VOIS (Vodafone Intelligent Solutions) – Edunet Foundation',
    type: 'Virtual Internship',
    duration: 'March 2026 – April 2026',
    location: 'Remote',
    responsibilities: [
      'Used Nmap for network reconnaissance and host discovery to identify open ports, running services, and weak spots in lab environments.',
      'Captured and analyzed TCP/IP traffic with Wireshark to spot unusual traffic patterns.',
      'Completed controlled browser-exploitation labs with BeEF to understand client-side attacks and defenses.',
    ],
    tools: ['Nmap', 'Wireshark', 'BeEF', 'TCP/IP Analysis'],
  },
];
