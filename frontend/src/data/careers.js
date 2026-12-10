/*
  CAREERS DATA
  ------------
  This file uses the SAME shape the MongoDB "careers" collection will use.
  When the backend is ready, a seed script will load this file into MongoDB
  and the frontend will fetch it from the API instead (see src/services/api.js).

  Fields:
  - slug          unique id used in URLs (/careers/:slug, /roadmaps/:slug)
  - matchWeights  points this career gets for each quiz answer
                  (used by src/utils/careerMatcher.js). Adding a new career
                  only needs new weights here, no code changes.
  - nepalMarket   REAL data from Nepali job listings. Fill these in by hand
                  from merojob / jobsnepal etc. Leave listingsReviewed at 0
                  until the numbers are checked: the Nepal section stays
                  hidden on the page until then. Do NOT guess salaries.
*/

const emptyNepalMarket = () => ({
  listingsReviewed: 0,   // how many job posts you actually read
  reviewedOn: null,      // e.g. 'December 2026'
  sources: [],           // e.g. ['merojob.com', 'jobsnepal.com']
  salaryRange: null,     // e.g. 'NPR 30,000–50,000 / month (entry level)', only if posts state it
  commonTitles: [],      // job titles that kept appearing
  topSkills: [],         // skills that kept appearing in requirements
  notes: null,           // one or two sentences of what you noticed
})

export const careers = [
  {
    id: 1,
    title: 'Frontend Developer',
    slug: 'frontend-developer',
    category: 'Technology',
    duration: '4–6 months',
    level: 'Beginner Friendly',
    workStyle: 'Technical + Creative',
    opportunity: 'Nepal + Remote',

    description:
      'Learn how to build modern websites and interactive web applications.',

    overview:
      'Frontend developers build the parts of websites and web applications that users see and interact with. They work with layout, design, functionality and user experience.',

    skills: [
      'Internet Basics',
      'HTML & CSS',
      'JavaScript',
      'Git & GitHub',
      'React',
      'APIs',
      'Testing',
      'Deployment',
    ],

    matchWeights: {
      interest: { technology: 3, creative: 1 },
      activity: { building: 3, design: 1 },
      workStyle: { technical: 2, creative: 1 },
    },

    nepalMarket: emptyNepalMarket(),

    popular: true,
  },

  {
    id: 2,
    title: 'Data Analyst',
    slug: 'data-analyst',
    category: 'Data',
    duration: '5–7 months',
    level: 'Beginner Friendly',
    workStyle: 'Analytical',
    opportunity: 'Nepal + Global',

    description:
      'Learn how to work with data, find insights and support better decisions.',

    overview:
      'Data analysts collect, clean and analyze data to identify useful patterns and help organizations make informed decisions.',

    skills: [
      'Excel',
      'Statistics',
      'SQL',
      'Data Cleaning',
      'Power BI',
      'Python Basics',
      'Data Visualization',
      'Projects',
    ],

    matchWeights: {
      interest: { data: 3 },
      activity: { analysis: 3 },
      workStyle: { analytical: 3 },
    },

    nepalMarket: emptyNepalMarket(),

    popular: true,
  },

  {
    id: 3,
    title: 'UI/UX Designer',
    slug: 'ui-ux-designer',
    category: 'Creative',
    duration: '4–6 months',
    level: 'Beginner Friendly',
    workStyle: 'Creative + Research',
    opportunity: 'Nepal + Remote',

    description:
      'Learn how to design useful, accessible and engaging digital experiences.',

    overview:
      'UI/UX designers research user needs and design digital products that are easy, useful and enjoyable to use.',

    skills: [
      'Design Principles',
      'User Research',
      'Wireframing',
      'Figma',
      'Prototyping',
      'Usability Testing',
      'Portfolio',
    ],

    matchWeights: {
      interest: { creative: 3, technology: 1 },
      activity: { design: 3 },
      workStyle: { creative: 3, people: 1, analytical: 1 },
    },

    nepalMarket: emptyNepalMarket(),

    popular: true,
  },

  {
    id: 4,
    title: 'Digital Marketer',
    slug: 'digital-marketer',
    category: 'Business',
    duration: '3–5 months',
    level: 'Beginner Friendly',
    workStyle: 'Creative + Analytical',
    opportunity: 'Nepal + Remote',

    description:
      'Learn digital marketing, content, social media and campaign strategy.',

    overview:
      'Digital marketers use online channels to connect businesses with customers through content, search, social media and advertising.',

    skills: [
      'Marketing Fundamentals',
      'Content Marketing',
      'Social Media',
      'SEO',
      'Paid Advertising',
      'Analytics',
      'Campaign Strategy',
    ],

    matchWeights: {
      interest: { business: 3, data: 1 },
      activity: { communication: 3, analysis: 1 },
      workStyle: { people: 2, creative: 1, analytical: 1 },
    },

    nepalMarket: emptyNepalMarket(),

    popular: true,
  },

  {
    id: 5,
    title: 'Backend Developer',
    slug: 'backend-developer',
    category: 'Technology',
    duration: '5–7 months',
    level: 'Intermediate',
    workStyle: 'Technical + Problem Solving',
    opportunity: 'Nepal + Remote',

    description:
      'Learn how servers, APIs, databases and application logic work together.',

    overview:
      'Backend developers build the server-side systems that power websites and applications, including APIs, databases, authentication and business logic.',

    skills: [
      'Programming Fundamentals',
      'Git & GitHub',
      'Backend Framework',
      'REST APIs',
      'Databases',
      'Authentication',
      'Testing',
      'Deployment',
    ],

    matchWeights: {
      interest: { technology: 3, data: 1 },
      activity: { building: 3 },
      workStyle: { technical: 3, analytical: 1 },
    },

    nepalMarket: emptyNepalMarket(),

    popular: false,
  },

  {
    id: 6,
    title: 'Project Manager',
    slug: 'project-manager',
    category: 'Business',
    duration: '3–5 months',
    level: 'Beginner Friendly',
    workStyle: 'People + Organization',
    opportunity: 'Nepal + Global',

    description:
      'Learn how to plan, organize and coordinate projects from start to finish.',

    overview:
      'Project managers help teams plan work, manage timelines, coordinate people and resources, monitor risks and deliver project objectives.',

    skills: [
      'Project Fundamentals',
      'Planning',
      'Communication',
      'Risk Management',
      'Agile Basics',
      'Project Tools',
      'Leadership',
    ],

    matchWeights: {
      interest: { business: 2 },
      activity: { planning: 3, communication: 1 },
      workStyle: { leadership: 3, people: 2 },
    },

    nepalMarket: emptyNepalMarket(),

    popular: false,
  },
]

export const categories = ['Technology', 'Data', 'Creative', 'Business']
