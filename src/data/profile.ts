export interface ProfileData {
  name: string;
  initials: string;
  eyebrow: string;
  headline: string;
  homeIntro: string;
  location: string;
  email: string;
  domain: string;
  resumePath: string;
  links: {
    github: string;
    linkedin: string;
  };
  education: {
    institution: string;
    degree: string;
    duration: string;
    location: string;
  };
  about: {
    paragraphs: string[];
    focusAreas: string[];
  };
}

export const profile: ProfileData = {
  name: 'Suryansh Gupta',
  initials: 'SG',
  eyebrow: 'Cybersecurity Blue Team/SOC',
  headline: 'Focused on network security, traffic analysis, and web application security.',
  homeIntro:
    'Information Technology undergraduate at AKGEC (online as suryanshsec07) building practical experience in network reconnaissance, packet analysis, and web application security through internships, lab practice, and Python tools.',
  location: 'Ghaziabad, Uttar Pradesh, India',
  email: 'suryanshgupta1250@gmail.com',
  domain: 'https://suryanshgupta.com/',
  resumePath: '/resume.pdf',
  links: {
    github: 'https://github.com/suryanshsec07',
    linkedin: 'https://www.linkedin.com/in/suryanshsec07',
  },
  education: {
    institution: 'Ajay Kumar Garg Engineering College',
    degree: 'B.Tech, Information Technology',
    duration: '2025 – 2029',
    location: 'Ghaziabad, Uttar Pradesh, India',
  },
  about: {
    paragraphs: [
      'I am Suryansh Gupta (known online as suryanshsec07), a B.Tech Information Technology student at Ajay Kumar Garg Engineering College (AKGEC) in Ghaziabad, Uttar Pradesh, with a primary focus on cybersecurity, network security, and defensive Blue Team/SOC fundamentals.',
      'I prefer learning by working directly with security tools and lab environments—mapping hosts and open services with Nmap, inspecting TCP/IP packet captures in Wireshark, testing client-side and web application vulnerabilities in Kali Linux, and writing network utilities in Python.',
      'Through cybersecurity internships with VOIS – Edunet Foundation and NetworkWalks, I have applied defensive and security assessment concepts to structured lab engagements, including evaluating the simulated MediRoza General Hospital web application for reconnaissance exposure, SQL Injection, and authentication flaws.',
      'Outside security coursework, I served as a Google Gemini Student Ambassador from May to October 2026, organizing campus demonstrations and helping students at AKGEC find practical uses for AI tools. Going forward, I am continuing to build my foundation in SOC workflows, network security, and cloud security.',
    ],
    focusAreas: [
      'Network Security & Reconnaissance',
      'Web Application Vulnerability Testing',
      'TCP/IP Traffic Analysis',
      'SOC & Blue Team Fundamentals',
      'Python Security Tooling',
    ],
  },
};
