export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  context: string;
  description: string;
  highlights: string[];
  technologies: string[];
  skills: string[];
  githubUrl: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'network-port-scanner',
    category: 'PYTHON TOOL',
    title: 'Network Port Scanner',
    context: 'Personal Project',
    description:
      'A multithreaded TCP port scanner built by Suryansh Gupta in Python with a graphical interface designed to scan custom port ranges on target IP addresses and hostnames.',
    highlights: [
      'Uses concurrent threads to scan specified port ranges efficiently across target hosts.',
      'Displays discovered open ports alongside their corresponding service names in real time.',
      'Includes built-in result logging to export open-port findings into a text file for documentation and reporting.',
    ],
    technologies: ['Python', 'Multithreading', 'GUI'],
    skills: ['Network Scanning', 'Service Enumeration', 'Security Tooling'],
    githubUrl: 'https://github.com/suryanshsec07/port-scanner',
  },
  {
    id: 'mediroza-pentest',
    category: 'WEB APP SECURITY',
    title: 'Web Application Penetration Testing — MediRoza General Hospital',
    context: 'NetworkWalks Internship Project',
    description:
      'Authorized web application security assessment of a simulated hospital platform conducted during the NetworkWalks internship to examine common vulnerabilities and their impact on sensitive patient data.',
    highlights: [
      'Performed initial website reconnaissance using robots.txt to uncover exposed directories and sensitive information disclosure.',
      'Tested for SQL Injection and authentication security weaknesses, and evaluated PDF password protection on lab reports.',
      'Documented how minor misconfigurations can escalate into broader data exposure risks, emphasizing secure coding and access control.',
    ],
    technologies: ['Kali Linux', 'Web Reconnaissance', 'SQL Injection Testing'],
    skills: ['Web Application Security', 'Vulnerability Assessment', 'Security Reporting'],
    githubUrl: 'https://github.com/suryanshsec07/NETWORKWALKS-B084-WK4-LIVE-PROJECT',
  },
];
