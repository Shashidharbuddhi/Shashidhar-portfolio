export const profile = {
  name: 'Shashidhar Buddhi',
  pronouns: 'He/Him',
  headline:
    'Software Engineer | Backend & Systems Developer | Full-Stack Developer | AI & ML Fundamentals',
  subheadline:
    'CSE (Artificial Intelligence) student focused on scalable software systems, backend engineering, problem-solving, and modern web technologies.',
  cta: 'Open to Software Engineering, Backend, and Full-Stack Internship Opportunities',
  location: 'Bengaluru, India',
  email: 'shashidharbuddhi@gmail.com',
  github: 'https://github.com/Shashidharbuddhi',
  leetcode: 'https://leetcode.com/u/shashidhar_b18/',
  linkedin: 'https://www.linkedin.com/in/shashidhar-buddhi-0a06642b7/',
}

export const aboutCopy =
  "I am a Computer Science and Engineering (Artificial Intelligence) undergraduate at Jain (Deemed-to-be) University, Bengaluru. I am focused on strengthening core software engineering fundamentals, including data structures and algorithms, object-oriented programming, backend development, and scalable systems. I enjoy problem-solving, building reliable software components, and continuously improving my technical depth through hands-on learning and real-world projects. Currently, I am preparing for software engineering and backend internship opportunities and open to learning, collaborating, and contributing in fast-paced technical teams."

export const education = {
  university: 'Jain (Deemed-to-be) University',
  degree: 'Bachelor of Technology - Artificial Intelligence',
  duration: 'Aug 2023 - May 2027',
  cgpa: '9.38 / 10',
  highlights: [
    '10th ICSE The Oxford English School - 87.6%',
    '12th CBSE Sri Chaitanya Techno School - 72.2%',
  ],
}

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['Java', 'JavaScript', 'Python'],
  },
  {
    title: 'Frontend',
    skills: ['React.js', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'FastAPI'],
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    title: 'AI / ML',
    skills: ['NLP', 'Transformers', 'Neural Networks - Deep Learning'],
  },
  {
    title: 'Core CS',
    skills: [
      'Data Structures and Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
      'Concurrency',

    ],
  },
  {
    title: 'Tools',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Postman',
      'Linux',
      'VS Code',
      'IntelliJ',
      'Render',
      'Vercel',
    ],
  },
]

export const projects = [
  {
    title: 'MailQueue - Email Scheduler',
    description: 'An asynchronous email scheduling engine with a React dashboard, persistent jobs and a dedicated delivery worker.',
    features: ['Transactional outbox and delayed jobs', 'Retry and rate-limit coordination', 'Searchable delivery dashboard', 'Ethereal SMTP test delivery'],
    tech: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Elasticsearch'],
    live: 'https://outbox-labs-email-scheduler-rosy.vercel.app/',
    github: 'https://github.com/Shashidharbuddhi/MailQueue-Email-Scheduler',
    featured: true,
  },
  {
    title: 'JiraLite - Agile Project Management Platform',
    description:
      'A Jira-inspired Agile project management platform with Kanban workflows, sprint-based task tracking, role-based collaboration, and scalable REST APIs.',
    features: [
      'JWT authentication and protected routes',
      'Role-based access control',
      'Sprint management and Kanban boards',
      'MongoDB powered MERN stack',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    live: 'https://jira-lite-one.vercel.app',
    github: 'https://github.com/Shashidharbuddhi/JiraLite',
    featured: true,
  },
  {
    title: 'Blogify App',
    description:
      'A blog publishing platform built with Node.js and Express.js that lets authors upload posts with clean UI styling.',
    features: ['Author-based blog uploads', 'Express.js routing', 'Bootstrap styling'],
    tech: ['Node.js', 'Express.js', 'Bootstrap'],
    github: 'https://github.com/Shashidharbuddhi/Blogify',
  },
  {
    title: 'DiagnoMind',
    description:
      'An intelligent healthcare platform leveraging machine learning for smart diagnostics and health insights with reasoning over clinical datasets.',
    features: ['MIMIC-IV dataset exploration', 'BERT-based model reasoning'],
    tech: ['AI', 'Machine Learning', 'Healthcare'],
    github: 'https://github.com/Shashidharbuddhi/Diagnomind---Cognitive-health-care',
  },
]

export const experiences = [
  {
    title: 'Caterpillar - Inside the Machine 2026',
    description:
      "Selected among the top 5 university students to attend Caterpillar's industrial innovation and manufacturing experience program.",
  },
  {
    title: 'CIDECODE Hackathon',
    description:
      'Participated in an intensive 24-hour hackathon focused on problem-solving and innovation.',
  },
  {
    title: 'Google Generative AI Study Jams',
    description:
      'Completed hands-on labs and learning modules focused on Generative AI technologies.',
  },
]

export const achievements = [
  'Solved 300+ Data Structures and Algorithms problems across LeetCode, GFG and NeetCode',
  'Selected for Caterpillar Inside the Machine 2026; ranked in the university’s top five',
  'National Semifinalist in Flipkart GRiD 8.0, a large-scale software engineering challenge',
  'Hackathon experience (CIDECODE)',
]
