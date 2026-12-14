export const profile = {
  name: 'Radha Kulkarni',
  role: 'Full Stack Developer',
  location: 'Pune, India',
  email: 'radhakk0624@gmail.com',
  phone: '+91 91759 24602',
  summary: 'Full Stack Developer with 4 years of experience building secure, responsive web applications and backend services. I work across React, TypeScript, Node.js and Python, with experience in REST APIs, PostgreSQL, cloud deployment, performance optimization and AI-enabled solutions.',
  github: 'https://github.com/radhakulkarni24',
  linkedin: 'https://www.linkedin.com/',
  resume: '/Radha-Kulkarni-Resume.pdf'
};

export const skills = [
  { title: 'Frontend', items: ['React.js', 'Next.js', 'Angular', 'TypeScript', 'JavaScript', 'Redux Toolkit', 'HTML5', 'CSS3 / SCSS', 'Tailwind CSS', 'Responsive Design'] },
  { title: 'Backend & APIs', items: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'REST APIs', 'Microservices', 'GraphQL', 'JWT', 'RBAC'] },
  { title: 'Database & Cloud', items: ['PostgreSQL', 'MySQL', 'MongoDB (Basic)', 'AWS', 'Microsoft Azure', 'Amazon S3', 'PL/SQL'] },
  { title: 'Tools & Practices', items: ['Git', 'GitHub', 'Bitbucket', 'Docker', 'Jenkins', 'CI/CD', 'JMeter', 'Jest', 'Agile / Scrum'] },
  { title: 'AI & Productivity', items: ['Agentic AI', 'NLP', 'LUIS', 'Microsoft Bot Framework', 'Cursor', 'GitHub Copilot', 'Claude'] }
];

export const experience = [
  {
    company: 'Acnovate Corporation', role: 'Software Developer', period: 'May 2026 — August 2026', location: 'Pune, India',
    points: [
      'Created Business Requirement Documents (BRDs) to connect application development with business objectives and KPIs.',
      'Presented Agentic AI architecture and concepts to cross-functional engineering teams.',
      'Used Appsmith to analyze application workflows, map microservices and improve project handoffs.',
      'Performed performance and load testing with Apache JMeter, helping reduce latency by 25%.'
    ], tech: 'Agentic AI · Appsmith · Apache JMeter · JavaScript · PostgreSQL'
  },
  {
    company: 'Comsense Technologies', role: 'Senior Software Engineer', period: 'September 2024 — May 2026', location: 'Pune, India',
    points: [
      'Built reusable, performance-optimized interfaces using React, Angular and TypeScript.',
      'Integrated REST APIs and developed secure Node.js services using RBAC, OAuth and JWT.',
      'Refactored large React components into modular MVVM-style architecture and 25+ TypeScript domain services.',
      'Used Docker, Jenkins and AWS to support deployment workflows and scalable applications.',
      'Developed Next.js applications and optimized page performance and user experience.'
    ], tech: 'React · Next.js · TypeScript · Redux Toolkit · Node.js · AWS · Express · GraphQL · Docker'
  },
  {
    company: 'Celebal Technologies', role: 'Chatbot Developer', period: 'September 2021 — July 2024', location: 'Pune, India',
    points: [
      'Developed an employee helpdesk chatbot using Python, Node.js and Microsoft Bot Framework.',
      'Enabled employees to raise support tickets and track queries through Microsoft Teams.',
      'Applied NLP and a trained LUIS model to identify user intent and context.',
      'Built React dashboards, reusable UI components and REST API integrations.',
      'Worked with Azure services and MySQL-backed application data.'
    ], tech: 'Python · Node.js · Microsoft Bot Framework · LUIS · React · Azure · MySQL · FastAPI'
  }
];

export const projects = [
  {
    number: '01', title: 'Product Demonstration Platform', type: 'Full Stack Web Application',
    description: 'A platform for creating, customizing and sharing interactive product demonstrations. The resume lists React/TypeScript, Node.js, Express, Supabase, S3 and payment integration among the technologies.',
    tags: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Supabase', 'Amazon S3', 'Dodo Payments'],
    outcome: 'Product demo creation and subscription-based access workflows'
  },
  {
    number: '02', title: 'Employee Chatbot Ticketing Application', type: 'Conversational AI Application',
    description: 'An employee helpdesk chatbot that helps staff raise support tickets, track queries and get assistance through Microsoft Teams, using NLP to understand user intent.',
    tags: ['Python', 'Node.js', 'Microsoft Bot Framework', 'LUIS', 'React', 'FastAPI', 'Azure'],
    outcome: 'Self-service employee support and ticket tracking'
  }
];

export const education = [
  { school: 'MIT World Peace University', degree: 'Master of Computer Application (MCA)', period: 'June 2019 — March 2022' },
  { school: 'MIT School of Management', degree: 'Bachelor of Computer Application (BCA)', period: 'June 2016 — April 2019' }
];
