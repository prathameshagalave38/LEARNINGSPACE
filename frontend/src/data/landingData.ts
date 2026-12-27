export interface BranchItem {
  id: string
  code: string
  name: string
  description: string
  iconName:
    | 'Cpu'
    | 'Globe'
    | 'Cog'
    | 'Building2'
    | 'Zap'
    | 'CircuitBoard'
    | 'Radio'
    | 'Layers'
}

export interface MaterialCategory {
  id: string
  title: string
  description: string
  iconName:
    | 'BookOpen'
    | 'FileText'
    | 'FileQuestion'
    | 'CheckSquare'
    | 'Wrench'
    | 'ClipboardList'
    | 'ListChecks'
    | 'FolderOpen'
}

export interface SampleResource {
  id: string
  title: string
  branch: string
  semester: string
  subject: string
  subjectCode: string
  resourceType: string
  statusLabel: string
}

export interface PopularSubject {
  id: string
  code: string
  name: string
  description: string
  iconName: 'Terminal' | 'Code2' | 'Database' | 'Cpu' | 'Network' | 'Globe'
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Branches', href: '#branches' },
  { label: 'Study Materials', href: '#materials' },
  { label: 'Syllabus', href: '#experience' },
  { label: 'Previous Papers', href: '#recent-resources' },
  { label: 'About Us', href: '#why-choose' },
] as const

export const PLATFORM_HIGHLIGHTS = [
  { label: 'Engineering Branches', value: 'Multiple Diploma Streams' },
  { label: 'Curriculum Schemes', value: 'K-Scheme & I-Scheme' },
  { label: 'Available Study Materials', value: 'Organized by Subject' },
  { label: 'Academic Resources', value: 'Notes, PYQs & Syllabi' },
] as const

export const BRANCHES: BranchItem[] = [
  {
    id: 'co',
    code: 'CO / CM',
    name: 'Computer Engineering',
    description: 'Programming, data structures, operating systems, databases, and software engineering resources.',
    iconName: 'Cpu',
  },
  {
    id: 'if',
    code: 'IF',
    name: 'Information Technology',
    description: 'Web technologies, networking, software testing, and information security study materials.',
    iconName: 'Globe',
  },
  {
    id: 'me',
    code: 'ME',
    name: 'Mechanical Engineering',
    description: 'Thermodynamics, strength of materials, manufacturing processes, and CAD manuals.',
    iconName: 'Cog',
  },
  {
    id: 'ce',
    code: 'CE',
    name: 'Civil Engineering',
    description: 'Surveying, structural mechanics, concrete technology, and construction management notes.',
    iconName: 'Building2',
  },
  {
    id: 'ee',
    code: 'EE',
    name: 'Electrical Engineering',
    description: 'Electrical circuits, power systems, machines, and switchgear protection resources.',
    iconName: 'Zap',
  },
  {
    id: 'ex',
    code: 'EX',
    name: 'Electronics Engineering',
    description: 'Analog electronics, digital techniques, microcontrollers, and embedded systems.',
    iconName: 'CircuitBoard',
  },
  {
    id: 'ej',
    code: 'EJ / ET',
    name: 'Electronics & Telecommunication',
    description: 'Communication systems, signal processing, VLSI basics, and network analysis.',
    iconName: 'Radio',
  },
  {
    id: 'other',
    code: 'ALL',
    name: 'Other Engineering Branches',
    description: 'Expanding coverage for Automobile, Chemical, AI & Data Science, and allied diploma streams.',
    iconName: 'Layers',
  },
]

export const MATERIAL_CATEGORIES: MaterialCategory[] = [
  {
    id: 'notes',
    title: 'Study Notes',
    description: 'Unit-wise, exam-oriented notes structured for quick revision before unit tests and finals.',
    iconName: 'BookOpen',
  },
  {
    id: 'syllabus',
    title: 'MSBTE Syllabus',
    description: 'Scheme-separated K-Scheme and I-Scheme syllabus PDFs with course outcomes and weightage.',
    iconName: 'FileText',
  },
  {
    id: 'pyq',
    title: 'Previous Year Question Papers',
    description: 'Winter and Summer examination papers organized by subject code and academic session.',
    iconName: 'FileQuestion',
  },
  {
    id: 'model-answer',
    title: 'Model Answer Papers',
    description: 'Step-by-step marking scheme solutions to understand expected answer presentation.',
    iconName: 'CheckSquare',
  },
  {
    id: 'practical-manuals',
    title: 'Practical Manuals',
    description: 'Laboratory manuals, experiment procedures, and practical reference guides.',
    iconName: 'Wrench',
  },
  {
    id: 'assignments',
    title: 'Assignments',
    description: 'Unit-wise practice assignments and question banks for continuous internal assessment.',
    iconName: 'ClipboardList',
  },
  {
    id: 'mcq',
    title: 'MCQ Resources',
    description: 'Topic-wise objective practice sets for online and concept-check assessments.',
    iconName: 'ListChecks',
  },
  {
    id: 'other-resources',
    title: 'Other Academic Resources',
    description: 'Micro-project reference guides, formula sheets, and supplementary study handouts.',
    iconName: 'FolderOpen',
  },
]

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Choose Your Branch',
    description: 'Select your engineering branch.',
  },
  {
    step: '02',
    title: 'Select Your Semester',
    description: 'Find your current academic semester.',
  },
  {
    step: '03',
    title: 'Choose Your Subject',
    description: 'Explore subject-wise resources.',
  },
  {
    step: '04',
    title: 'Access Study Materials',
    description: 'View or download available academic resources.',
  },
] as const

export const WHY_CHOOSE_BENEFITS = [
  {
    title: 'Organized Study Resources',
    description: 'Every document is categorized by branch, scheme, semester, and subject code.',
  },
  {
    title: 'Easy Navigation',
    description: 'Reach your target subject in four steps or jump directly using keyword search.',
  },
  {
    title: 'Branch-wise & Semester-wise Structure',
    description: 'Separate K-Scheme and I-Scheme tracks prevent studying outdated syllabi.',
  },
  {
    title: 'Convenient PDF Access',
    description: 'Clean PDF viewing and download flow without misleading pop-ups.',
  },
  {
    title: 'Student-Friendly Interface',
    description: 'Distraction-free academic layout designed for focused exam preparation.',
  },
  {
    title: 'Mobile-Friendly Experience',
    description: 'Responsive layout built to work cleanly on phones, tablets, and laptops.',
  },
  {
    title: 'Regular Resource Updates',
    description: 'Structured catalog maintenance after each Winter and Summer exam cycle.',
  },
  {
    title: 'Accessible Learning Materials',
    description: 'Open public discovery with clear indicators when a resource is not yet available.',
  },
] as const

export const SAMPLE_RESOURCES: SampleResource[] = [
  {
    id: 'res-1',
    title: 'Database Management System – Winter Question Paper',
    branch: 'Computer Engineering',
    semester: 'Semester 3',
    subject: 'Database Management System',
    subjectCode: '313302',
    resourceType: 'Previous Year Question Paper',
    statusLabel: 'Sample Preview',
  },
  {
    id: 'res-2',
    title: 'Java Programming – Model Answer Reference',
    branch: 'Computer Engineering',
    semester: 'Semester 4',
    subject: 'Java Programming',
    subjectCode: '22412',
    resourceType: 'Model Answer Paper',
    statusLabel: 'Sample Preview',
  },
  {
    id: 'res-3',
    title: 'Engineering Mechanics – K-Scheme Syllabus',
    branch: 'Mechanical Engineering',
    semester: 'Semester 2',
    subject: 'Engineering Mechanics',
    subjectCode: '312312',
    resourceType: 'MSBTE Syllabus',
    statusLabel: 'Sample Preview',
  },
]

export const POPULAR_SUBJECTS: PopularSubject[] = [
  {
    id: 'c-prog',
    code: 'Illustrative',
    name: 'Programming in C',
    description: 'Control structures, functions, arrays, pointers, and foundational problem solving.',
    iconName: 'Terminal',
  },
  {
    id: 'java',
    code: 'Illustrative',
    name: 'Java Programming',
    description: 'Object-oriented programming, inheritance, exception handling, and multithreading.',
    iconName: 'Code2',
  },
  {
    id: 'dbms',
    code: 'Illustrative',
    name: 'Database Management System',
    description: 'Relational model, SQL queries, normalization, transactions, and PL/SQL basics.',
    iconName: 'Database',
  },
  {
    id: 'os',
    code: 'Illustrative',
    name: 'Operating System',
    description: 'Process scheduling, deadlocks, memory management, and file system concepts.',
    iconName: 'Cpu',
  },
  {
    id: 'cn',
    code: 'Illustrative',
    name: 'Computer Networks',
    description: 'OSI and TCP/IP models, routing, switching, and network protocols.',
    iconName: 'Network',
  },
  {
    id: 'web',
    code: 'Illustrative',
    name: 'Web Development',
    description: 'HTML, CSS, JavaScript fundamentals, responsive layout, and client-side scripting.',
    iconName: 'Globe',
  },
]

export const PREVIEW_CATALOG: Record<
  string,
  {
    branchName: string
    subjects: { code: string; name: string; semester: string; files: { title: string; type: string }[] }[]
  }
> = {
  Computer: {
    branchName: 'Computer Engineering',
    subjects: [
      {
        code: '313302',
        name: 'Database Management System',
        semester: 'Sem 3',
        files: [
          { title: 'K-Scheme Official Syllabus Copy', type: 'Syllabus' },
          { title: 'Unit 1–3 Relational Model & SQL Notes', type: 'Study Notes' },
          { title: 'Sample Question Paper Format', type: 'PYQ' },
        ],
      },
      {
        code: '22412',
        name: 'Java Programming',
        semester: 'Sem 4',
        files: [
          { title: 'I-Scheme Syllabus Overview', type: 'Syllabus' },
          { title: 'OOP & Exception Handling Summary', type: 'Study Notes' },
          { title: 'Model Answer Structure Guide', type: 'Model Answer' },
        ],
      },
    ],
  },
  Mechanical: {
    branchName: 'Mechanical Engineering',
    subjects: [
      {
        code: '312312',
        name: 'Engineering Mechanics',
        semester: 'Sem 2',
        files: [
          { title: 'K-Scheme Curriculum Document', type: 'Syllabus' },
          { title: 'Force Systems & Equilibrium Notes', type: 'Study Notes' },
          { title: 'Practical Lab Manual Index', type: 'Practical Manual' },
        ],
      },
      {
        code: '22443',
        name: 'Mechanical Engineering Measurements',
        semester: 'Sem 4',
        files: [
          { title: 'I-Scheme Subject Syllabus', type: 'Syllabus' },
          { title: 'Metrology & Transducers Reference', type: 'Study Notes' },
        ],
      },
    ],
  },
  Civil: {
    branchName: 'Civil Engineering',
    subjects: [
      {
        code: '313321',
        name: 'Concrete Technology',
        semester: 'Sem 3',
        files: [
          { title: 'K-Scheme Syllabus PDF', type: 'Syllabus' },
          { title: 'Mix Design & Testing Notes', type: 'Study Notes' },
        ],
      },
      {
        code: '22301',
        name: 'Advanced Surveying',
        semester: 'Sem 3',
        files: [
          { title: 'Theodolite & Total Station Manual', type: 'Practical Manual' },
          { title: 'Previous Paper Reference', type: 'PYQ' },
        ],
      },
    ],
  },
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is Learning Space?',
    answer:
      'Learning Space is an independent educational resource platform designed to organize diploma engineering study materials—including notes, syllabi, previous year question papers, model answers, and practical manuals—into one structured portal.',
  },
  {
    id: 'faq-2',
    question: 'Who can use Learning Space?',
    answer:
      'Primary users are diploma engineering students following MSBTE curricula in Maharashtra, though anyone seeking structured engineering reference materials can browse the public catalog.',
  },
  {
    id: 'faq-3',
    question: 'Which engineering branches are supported?',
    answer:
      'The platform is planned around core diploma engineering streams such as Computer, Information Technology, Mechanical, Civil, Electrical, Electronics, and Electronics & Telecommunication, with a configuration-driven structure to expand further.',
  },
  {
    id: 'faq-4',
    question: 'Are study materials free?',
    answer:
      'Yes, public academic resources on the platform are intended to be freely accessible to students for exam preparation and study.',
  },
  {
    id: 'faq-5',
    question: 'Can I access resources without creating an account?',
    answer:
      'Yes. Public resource discovery—browsing branches, schemes, semesters, subjects, and accessing public materials—is designed to work without requiring a mandatory login.',
  },
  {
    id: 'faq-6',
    question: 'How can I find semester-wise study materials?',
    answer:
      'You can navigate sequentially by selecting your Branch, Academic Scheme (K-Scheme or I-Scheme), Semester, and Subject, or use the search bar to look up a subject name or subject code directly.',
  },
  {
    id: 'faq-7',
    question: 'Can I download PDF resources?',
    answer:
      'Yes. Once the full resource catalog is connected, verified PDFs for syllabi, question papers, model answers, and notes will be accessible for viewing and downloading across mobile and desktop devices.',
  },
  {
    id: 'faq-8',
    question: 'Is Learning Space an official MSBTE website?',
    answer:
      'No. Learning Space is an independent educational resource platform and is not officially affiliated with, endorsed by, or operated by MSBTE or any government institution.',
  },
  {
    id: 'faq-9',
    question: 'How can I report incorrect study materials?',
    answer:
      'The platform includes a planned broken-link and metadata issue reporting workflow so students can flag mislabeled schemes, wrong subjects, or unreadable files for administrator review.',
  },
  {
    id: 'faq-10',
    question: 'How can I contact Learning Space?',
    answer:
      'Official contact channels and support forms will be published in the Support section once the platform transitions from landing page preview to full public launch.',
  },
]
