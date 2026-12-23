import resumePdf from '../assets/Muhammed_Jaseer_Resume.pdf';
import yassistScreenshot from '../assets/download.png';
import yourStoreScreenshot from '../assets/yourStore.png';
import mediaPlayerScreenshot from '../assets/mediaPlayerScreenshot.png';
import experienceCertificate from '../assets/expCert.pdf';
import Nactet from '../assets/NACTET.pdf';
import ignouLogo from '../assets/Ignou.jpeg';
import luminarLogo from '../assets/Luminar.webp';

export const PORTFOLIO_DATA = {
  name: {
    first: 'MUHAMMED',
    last: 'JASEER C M',
    full: 'Muhammed Jaseer C M',
    initials: 'JM',
    role: 'MERN Stack Developer',
  },
  intro:
    'I build responsive, scalable, and user-friendly web applications using modern JavaScript technologies.',
  resumeUrl: resumePdf,
  resumeFileName: 'Muhammed_Jaseer_Resume.pdf',
  github: 'https://github.com/cmjaseer73-lgtm',
  linkedin: 'https://linkedin.com/in/muhammed-jaseer-1016b0309',
  email: 'cmjaseer73@gmail.com',
  phone: '+91 9746808962',
  location: 'Calicut, Kerala, India',
  availability: 'Available for opportunities',
  mainStack: 'React.js, TypeScript, Node.js, MongoDB, Firebase',
  titles: [
    'MERN Stack Developer',
    'React & TypeScript Engineer',
    'Firebase Application Builder',
  ],
  about: {
    summary:
      'MERN Stack Developer with hands-on experience building responsive, scalable web applications using React.js, TypeScript, JavaScript, Node.js, Express.js, MongoDB, and Firebase. Skilled in developing reusable UI components, integrating REST APIs, implementing Firebase authentication, and managing application data—with practical experience delivering dashboard interfaces and ticket management systems.',
    highlights: [
      {
        title: 'Frontend Architecture',
        subtitle: 'React.js, TypeScript, Tailwind CSS & reusable UI systems',
      },
      {
        title: 'Backend & Databases',
        subtitle: 'Node.js, Express.js, REST APIs, MongoDB & Firebase',
      },
      {
        title: 'Product Dashboards',
        subtitle: 'Ticket management, analytics & role-based workflows',
      },
    ],
  },
  skills: [
    {
      key: 'frontend',
      category: 'Frontend',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'TypeScript',
        'React.js',
        'Tailwind CSS',
        'Bootstrap',
        'Vite',
        'Material UI',
        'Shadcn/UI',
        'Radix UI',
        'Recharts',
      ],
    },
    {
      key: 'backend',
      category: 'Backend',
      items: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      key: 'database',
      category: 'Database',
      items: ['MongoDB', 'Firebase', 'Firebase Firestore', 'Firebase Storage'],
    },
    {
      key: 'tools',
      category: 'Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma', 'npm'],
    },
  ],
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'Coperor Creatives, Calicut',
      period: 'February 2026 – Present',
      technologies: [
        'React.js',
        'TypeScript',
        'Node.js',
        'Firebase',
        'Tailwind CSS',
        'Shadcn/UI',
        'REST APIs',
        'Git',
      ],
      points: [
        'Develop scalable web applications using React.js, TypeScript, Node.js, and Firebase.',
        'Build reusable UI components using Tailwind CSS and Shadcn/UI.',
        'Develop customer and ticket management modules.',
        'Integrate REST APIs and optimize application performance.',
        'Implement secure authentication and dashboard analytics.',
        'Collaborate using Git and GitHub in an Agile development environment.',
      ],
    },
    {
      role: 'Software Developer (Intern)',
      company: 'GeeseSquads',
      period: 'September 2025 – January 2026',
      technologies: ['React.js', 'TypeScript', 'Firebase Firestore', 'Firebase Storage'],
      points: [
        'Developed responsive web interfaces using React.js and TypeScript.',
        'Integrated Firebase Firestore and Firebase Storage.',
        'Built reusable UI components to reduce code duplication.',
        'Fixed bugs and enhanced application performance.',
        'Participated in feature development and deployment.',
      ],
    },
  ],
  projects: [
    {
      title: 'Ticket Management System',
      category: 'Full Stack',
      shortDescription:
        'A responsive customer support and ticket tracking platform with Firebase authentication, file uploads, and analytics.',
      overview:
        'Built a full-featured ticket management application designed to streamline customer support workflows, ticket assignment, and priority tracking.',
      problemSolved:
        'Replaced fragmented manual issue tracking with a centralized dashboard featuring real-time status updates, customer records, and searchable ticket queues.',
      stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
      points: [
        'Developed a responsive ticket management application.',
        'Implemented customer management, ticket creation, assignment, and priority tracking.',
        'Integrated Firebase for authentication, data storage, and file uploads.',
        'Built dashboard analytics, search, filtering, and CRUD functionality.',
      ],
      highlights: [
        'Type-safe React + TypeScript component architecture',
        'Firebase Auth, Firestore & Storage integration',
        'Interactive analytics and multi-criteria filtering',
      ],
      github: 'https://github.com/cmjaseer73-lgtm/yassist_backend',
      demo: 'https://yassist-backend.vercel.app/',
      kind: 'dash',
      image: yassistScreenshot,
    },
    {
      title: 'CSV-upload',
      category: 'Full Stack',
      shortDescription:
        'A CSV upload and tabular preview tool with client-side validation and reliable record parsing.',
      overview:
        'Created a clean utility application for uploading CSV files, validating row structure, and previewing parsed tabular data before processing.',
      problemSolved:
        'Prevents malformed CSV data from entering backend workflows by validating and previewing records cleanly on the client.',
      stack: ['React.js', 'TypeScript', 'Node.js'],
      points: [
        'Upload and parse CSV files with client-side validation.',
        'Preview tabular records cleanly before processing.',
        'Handle malformed rows and large datasets reliably.',
      ],
      highlights: [
        'Client-side CSV parsing and validation checks',
        'Clean tabular preview for uploaded records',
        'Graceful handling of malformed rows',
      ],
      github: 'https://github.com/jaseercm943/csv_upload',
      demo: 'https://csv-upload-two.vercel.app/',
      kind: 'dash',
      image: '',
    },
    {
      title: 'Media Player',
      category: 'MERN',
      shortDescription:
        'A responsive YouTube media library application with video categorization and watch history management.',
      overview:
        'Developed a media library web app enabling users to organize YouTube videos into categories and track watch history.',
      problemSolved:
        'Provides a structured, distraction-free interface for curating and revisiting categorized video playlists.',
      stack: ['React.js', 'Node.js'],
      points: [
        'YouTube video uploads and categorization.',
        'Watch history management.',
        'Responsive media library.',
      ],
      highlights: [
        'Modular React UI with category-based organization',
        'Persistent watch history tracking',
        'Responsive layout across desktop and mobile',
      ],
      github:
        'https://github.com/cmjaseer73-lgtm/Media_Player',
      demo: 'https://mediaplayer-sooty.vercel.app/',
      kind: 'media',
      image: mediaPlayerScreenshot,
    },
    {
      title: 'Your Store', 
      category: 'Frontend',
      shortDescription:
        'A responsive e-commerce storefront featuring category filtering, search, and real-time cart calculations.',
      overview:
        'Built an interactive shopping cart and product browsing experience with dynamic quantity controls and live order totals.',
      problemSolved:
        'Delivers fast, intuitive product discovery and frictionless cart state updates across screen sizes.',
      stack: ['React.js', 'JavaScript', 'Tailwind CSS'],
      points: [
        'Product listing with category filtering and search.',
        'Add, remove, and update item quantities in the cart.',
        'Dynamic subtotal and total price calculation.',
        'Responsive storefront layout across devices.',
      ],
      highlights: [
        'Instant search and category filtering',
        'Live subtotal and quantity state management',
        'Mobile-first Tailwind CSS layout',
      ],
      github: 'https://github.com/cmjaseer73-lgtm/yourstore',
      demo: 'https://yourstore-one.vercel.app/',
      kind: 'grid',
      image: yourStoreScreenshot,
    },
  ],
  education: [
    {
      period: '2025 – Present',
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Indira Gandhi National Open University (IGNOU)',
      image: ignouLogo,
    },
    {
      period: 'February 2025 – September 2025',
      degree: 'MEARN Full Stack Development',
      institution: 'Luminar Technolab',
      image: luminarLogo,
    },
  ],
  certifications: [
    {
      name: 'NACTET Certification',
      issuer: 'NACTET',
      doc: Nactet,
      fileName: 'NACTET_Certification.pdf',
    },
    {
      name: 'Professional Experience Certificate – GeeseSquads (Internship)',
      issuer: 'GeeseSquads',
      doc: experienceCertificate,
      fileName: 'GeeseSquads_Experience_Certificate.pdf',
    },
  ],
  navLinks: [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ],
};
