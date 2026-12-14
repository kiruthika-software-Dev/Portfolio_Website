import type {
  Profile,
  Project,
  SectionLink,
  SkillCategory,
  Certification,
} from '../types/portfolio'

export const resumePdfUrl =
  'https://drive.google.com/file/d/1tFdPm7Ie0GRU94y7qCa6eYYF341sci51/view?usp=drivesdk'

export const profile: Profile = {
  name: 'Kiruthika Subramanian',
  designation: 'Associate Software Engineer',
  headline: 'Software Engineer | Python | AI/ML | Generative AI',
  homeHeadline: 'Building Software Today. Engineering Intelligent Solutions for Tomorrow.',
  location: 'India',
  introduction:
    'With a Computer Science and Engineering background and professional experience in Python and .NET, I am building on that foundation as I learn to create practical AI-powered applications using machine learning, Generative AI, and large language models.',
  email: 'kiruthikav20443@gmail.com',
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kiruthika-subramanian-6b57a9216',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/kiruthika-software-Dev',
    },
    {
      label: 'Email',
      href: 'mailto:kiruthikav20443@gmail.com',
    },
  ],
  focus: [
    { name: 'Python', detail: 'Professional software development experience' },
    { name: '.NET', detail: 'Professional software development experience' },
    { name: 'Machine Learning', detail: 'Academic project experience' },
    { name: 'Generative AI', detail: 'Currently learning LLMs, RAG, and AI agents' },
  ],
  about: {
    statement:
      'I am a Computer Science and Engineering graduate currently working as an Associate Software Engineer. My professional experience with Python and .NET has given me a foundation in software development. An academic air-pollution prediction project introduced me to data processing and machine learning. I am now building on that experience as I learn to create practical applications with Artificial Intelligence and Generative AI. My long-term goal is to become an AI Engineer who builds useful, dependable intelligent systems.',
    education: [
      {
        degree: 'B.E. in Computer Science and Engineering',
        institution: 'R.M.K. Engineering College',
        year: '2020–2024',
        grade: 'CGPA: 8.72',
      },
    ],
    experience: [
      {
        period: 'March 2025 — Present',
        role: 'Associate Software Engineer',
        organization: 'Tech Mahindra',
        location: 'Bengaluru',
        summary:
          'Working in the banking and financial services domain with professional experience in Python and .NET. This role is strengthening my software engineering foundation as I work toward AI engineering.',
        technologies: ['Python', '.NET', 'Microsoft SQL Server'],
        employmentType: 'Full-time',
        responsibilities: [
          'Writing and executing SQL queries for data retrieval and validation.',
          'Working with relational databases and structured data.',
          'Analysing database records and troubleshooting data inconsistencies.',
          'Supporting backend data operations and application workflows.',
          'Performing data validation to ensure accuracy and consistency.',
          'Understanding enterprise application logic and business requirements.',
          'Collaborating with technical teams on issue analysis and resolution.',
        ],
        contributions: [
          'Supported SQL-based data retrieval and validation for enterprise application workflows.',
          'Analysed database records to identify data inconsistencies and support issue resolution.',
          'Assisted with database-related troubleshooting and data accuracy checks.',
        ],
        achievements: [
          'Gained hands-on experience working with SQL Server and enterprise BFSI application workflows.',
          'Contributed to database-related tasks, data validation, and troubleshooting while strengthening technical and problem-solving skills.',
        ],
      },
    ],
    technicalInterests: [
      'Python for AI engineering',
      'Machine Learning and Deep Learning',
      'Generative AI and Large Language Models',
      'LangChain and LangGraph',
      'Retrieval-Augmented Generation (RAG)',
      'AI agents, automation, and AI application development',
    ],
    personalInterests: ['Outdoor games', 'Foosball'],
  },
}

export const navigationLinks: SectionLink[] = [
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Work', href: '/projects' },
  { label: 'Lab', href: '/lab' },
]

export const skillCategories: SkillCategory[] = [
  {
    title: 'Professional experience',
    subtitle: 'Technologies used in my software engineering role',
    skills: ['Python', '.NET', 'Microsoft SQL Server'],
  },
  {
    title: 'Software development',
    subtitle: 'Programming, APIs, and development tools',
    skills: ['C#', 'SQL', 'REST APIs', 'Git', 'Azure DevOps'],
  },
  {
    title: 'Machine learning project',
    subtitle: 'Methods and tools used in my academic project',
    skills: [
      'Machine Learning fundamentals',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'Random Forest',
      'XGBoost',
    ],
  },
  {
    title: 'Cloud fundamentals',
    subtitle: 'Cloud platforms and training',
    skills: ['AWS fundamentals', 'Google Cloud fundamentals'],
  },
  {
    title: 'Currently learning',
    subtitle: 'Building knowledge for AI and Generative AI roles',
    skills: [
      'Python for AI engineering',
      'Deep Learning',
      'Large Language Models (LLMs)',
      'LangChain',
      'LangGraph',
      'Retrieval-Augmented Generation (RAG)',
      'Prompt Engineering',
      'AI Agents and automation',
      'AI Application Development',
    ],
  },
]

export const certifications: Certification[] = [
  {
    title: 'Essential Google Cloud Infrastructure: Foundation',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Apr 2023',
    skills: ['Google Cloud Platform (GCP)'],
  },
  {
    title: 'Google Cloud Fundamentals: Core Infrastructure',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Apr 2023',
    skills: ['Google Cloud Platform (GCP)'],
  },
  {
    title: 'Perform Foundational Data, ML, and AI Tasks in Google Cloud',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Feb 2023',
    skills: ['Google Cloud Platform (GCP)', 'Data', 'ML', 'AI'],
  },
  {
    title: 'Baseline: Data, ML, AI',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Jan 2023',
    skills: ['Google Cloud Platform (GCP)', 'Data', 'ML', 'AI'],
  },
  {
    title: 'Build and Secure Networks in Google Cloud',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Oct 2023',
    skills: ['Google Cloud Platform (GCP)', 'Networking'],
  },
  {
    title: 'Create and Manage Cloud Resources',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Oct 2023',
    skills: ['Google Cloud Platform (GCP)'],
  },
  {
    title: 'Networking Fundamentals in Google Cloud',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Jan 2023',
    skills: ['Google Cloud Platform (GCP)', 'Networking'],
  },
  {
    title: 'Baseline: Infrastructure',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Oct 2023',
    skills: ['Google Cloud Platform (GCP)', 'Cloud Computing'],
  },
  {
    title: 'Perform Foundational Infrastructure Tasks in Google Cloud',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Oct 2023',
    skills: ['Google Cloud Platform (GCP)', 'Infrastructure'],
  },
  {
    title: 'Google Cloud Essentials',
    issuer: 'Google Cloud Skills Boost',
    issued: 'Oct 2023',
    skills: ['Google Cloud Platform (GCP)'],
  },
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'Amazon Web Services (AWS)',
    issued: 'Jan 2025',
    skills: ['Amazon Web Services (AWS)', 'Cloud Computing'],
  },
]

export const projects: Project[] = [
  {
    slug: 'air-pollution-prediction',
    title: 'Air Pollution Prediction Using Machine Learning',
    type: 'Academic',
    category: 'AI / Machine Learning',
    shortDescription:
      'An academic project exploring air-pollution data, data processing, predictive modelling, and machine-learning model evaluation.',
    problem:
      'This project explores how machine-learning methods can be applied to air-pollution data to study patterns and make predictions.',
    objective:
      'To gain practical experience processing air-pollution data, developing predictive models, and evaluating their results.',
    technologies: [
      'Python',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'XGBoost',
      'Jupyter Notebook',
    ],
    features: [
      'Historical air pollution data analysis',
      'Data preprocessing and cleaning',
      'Comparison of multiple machine learning algorithms',
      'Training and evaluation of regression and ensemble models',
      'Future air pollution level prediction',
      'Random Forest selected as the final prediction model',
      'Pollution trend identification across selected regions',
    ],
    contribution: [
      'Collected and analysed historical air pollution datasets.',
      'Performed data cleaning and preprocessing.',
      'Implemented and experimented with multiple machine learning algorithms.',
      'Trained and evaluated models to compare prediction performance.',
      'Worked with Random Forest and XGBoost models.',
      'Contributed to selecting Random Forest as the final model.',
      'Analysed model results and prediction outputs.',
    ],
    github: 'https://github.com/kiruthika-software-Dev/AQI-Prediction-Using-ML',
    finalModel: 'Random Forest',
    datasetStatus: 'Pending',
    metricsStatus: 'Pending',
    screenshotStatus: 'Pending',
    futureImprovements: [
      'Add verified dataset documentation.',
      'Publish reproducible model performance metrics.',
      'Add screenshots and a project walkthrough.',
    ],
  },
]
