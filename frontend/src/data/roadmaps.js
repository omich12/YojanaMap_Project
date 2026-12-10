/*
  ROADMAPS DATA
  -------------
  Keyed by career slug. Same shape MongoDB will store (each roadmap will sit
  inside its career document). Skill ids are strings so saved progress keeps
  working after the data moves to MongoDB.

  Resource fields: id, title, provider, url, type, cost (Free/Paid),
  language (English/Nepali), source (Global/Local).

  CONTENT TODO (team): every roadmap still needs verified Nepali-language
  resources (source: 'Local', language: 'Nepali'). Find them, open the link,
  watch a few minutes, THEN add them here with the real URL.
  Click-test every URL below before the demo.
*/

export const roadmaps = {
  'frontend-developer': {
    title: 'Frontend Developer',
    description:
      'Follow this roadmap step by step to build the core skills needed for frontend development.',

    sections: [
      {
        id: 'fe-foundations',
        title: 'Foundations',
        level: 'Beginner',
        description: 'Start with the fundamentals of the web.',
        skills: [
          {
            id: 'fe-internet-basics',
            title: 'Internet Basics',
            type: 'required',
            estimatedTime: '1 week',
            description:
              'Understand how the internet, browsers, websites, HTTP and domain names work.',
            resources: [
              { id: 'r1', title: 'How the Web Works', provider: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works', type: 'Article', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'fe-html-css',
            title: 'HTML & CSS',
            type: 'required',
            estimatedTime: '3–4 weeks',
            description:
              'Learn how to structure web pages using HTML and style them using CSS.',
            resources: [
              { id: 'r1', title: 'HTML Reference & Guides', provider: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
              { id: 'r2', title: 'Responsive Web Design Certification', provider: 'freeCodeCamp', url: 'https://www.freecodecamp.org/learn', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'fe-programming',
        title: 'Programming',
        level: 'Beginner',
        description: 'Learn programming and development tools.',
        skills: [
          {
            id: 'fe-javascript',
            title: 'JavaScript',
            type: 'required',
            estimatedTime: '5–6 weeks',
            description:
              'Learn programming fundamentals and make websites interactive using JavaScript.',
            resources: [
              { id: 'r1', title: 'The Modern JavaScript Tutorial', provider: 'javascript.info', url: 'https://javascript.info/', type: 'Article', cost: 'Free', language: 'English', source: 'Global' },
              { id: 'r2', title: 'JavaScript Guide', provider: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'fe-git',
            title: 'Git & GitHub',
            type: 'recommended',
            estimatedTime: '1 week',
            description:
              'Learn version control and how developers manage and collaborate on code.',
            resources: [
              { id: 'r1', title: 'Get started with GitHub', provider: 'GitHub Docs', url: 'https://docs.github.com/en/get-started', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
              { id: 'r2', title: 'Pro Git (free book)', provider: 'git-scm.com', url: 'https://git-scm.com/book/en/v2', type: 'Book', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'fe-framework',
        title: 'Frontend Framework',
        level: 'Intermediate',
        description: 'Start building modern frontend applications.',
        skills: [
          {
            id: 'fe-react',
            title: 'React',
            type: 'required',
            estimatedTime: '4–5 weeks',
            description:
              'Learn components, props, state and other concepts used to build modern React applications.',
            resources: [
              { id: 'r1', title: 'Learn React', provider: 'react.dev', url: 'https://react.dev/learn', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'fe-tailwind',
            title: 'Tailwind CSS',
            type: 'optional',
            estimatedTime: '1 week',
            description:
              'Learn a utility-first CSS framework that can help you build interfaces faster.',
            resources: [
              { id: 'r1', title: 'Tailwind CSS Documentation', provider: 'Tailwind CSS', url: 'https://tailwindcss.com/docs', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'fe-app-dev',
        title: 'Application Development',
        level: 'Intermediate',
        description: 'Learn how real frontend applications work.',
        skills: [
          {
            id: 'fe-apis',
            title: 'Working with APIs',
            type: 'required',
            estimatedTime: '2 weeks',
            description:
              'Learn how frontend applications request and use information from backend APIs.',
            resources: [
              { id: 'r1', title: 'Using the Fetch API', provider: 'MDN', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'fe-testing',
            title: 'Testing',
            type: 'recommended',
            estimatedTime: '1–2 weeks',
            description:
              'Learn the basics of checking that your application works correctly.',
            resources: [
              { id: 'r1', title: 'Vitest Getting Started', provider: 'Vitest', url: 'https://vitest.dev/guide/', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'fe-career',
        title: 'Career Preparation',
        level: 'Advanced',
        description: 'Turn your skills into practical experience.',
        skills: [
          {
            id: 'fe-projects',
            title: 'Build Projects',
            type: 'required',
            estimatedTime: '4+ weeks',
            description:
              'Apply your skills by building practical frontend projects for your portfolio.',
            resources: [
              { id: 'r1', title: 'The Odin Project – Foundations', provider: 'The Odin Project', url: 'https://www.theodinproject.com/', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'fe-deployment',
            title: 'Deployment',
            type: 'required',
            estimatedTime: '1 week',
            description:
              'Learn how to publish your projects so other people can access them online.',
            resources: [
              { id: 'r1', title: 'Deploying a Static Site', provider: 'Vite', url: 'https://vite.dev/guide/static-deploy', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },
    ],
  },

  'data-analyst': {
    title: 'Data Analyst',
    description:
      'Go from spreadsheets to dashboards: the core skills employers ask data analysts for.',

    sections: [
      {
        id: 'da-foundations',
        title: 'Foundations',
        level: 'Beginner',
        description: 'Spreadsheets and the statistics behind every analysis.',
        skills: [
          {
            id: 'da-excel',
            title: 'Excel / Spreadsheets',
            type: 'required',
            estimatedTime: '3 weeks',
            description:
              'Formulas, sorting, filtering, pivot tables and charts.',
            resources: [
              { id: 'r1', title: 'Excel Tutorials', provider: 'GCFGlobal', url: 'https://edu.gcfglobal.org/en/excel/', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'da-statistics',
            title: 'Statistics Basics',
            type: 'required',
            estimatedTime: '3 weeks',
            description:
              'Averages, spread, distributions, sampling and correlation: enough to know what your numbers actually mean.',
            resources: [
              { id: 'r1', title: 'Statistics and Probability', provider: 'Khan Academy', url: 'https://www.khanacademy.org/math/statistics-probability', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'da-data-skills',
        title: 'Working with Data',
        level: 'Intermediate',
        description: 'Get data out of databases and make it usable.',
        skills: [
          {
            id: 'da-sql',
            title: 'SQL',
            type: 'required',
            estimatedTime: '3–4 weeks',
            description:
              'Query databases with SELECT, WHERE, GROUP BY and JOIN.',
            resources: [
              { id: 'r1', title: 'SQLBolt Interactive Lessons', provider: 'SQLBolt', url: 'https://sqlbolt.com/', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
              { id: 'r2', title: 'Intro to SQL', provider: 'Kaggle Learn', url: 'https://www.kaggle.com/learn/intro-to-sql', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'da-cleaning',
            title: 'Data Cleaning',
            type: 'required',
            estimatedTime: '2 weeks',
            description:
              'Handle missing values, duplicates, wrong formats and inconsistent text. Most real analysis time goes here.',
            resources: [
              { id: 'r1', title: 'Data Cleaning', provider: 'Kaggle Learn', url: 'https://www.kaggle.com/learn/data-cleaning', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'da-python',
            title: 'Python & Pandas',
            type: 'recommended',
            estimatedTime: '4 weeks',
            description:
              'Use Python and the pandas library to analyse data that is too big or messy for Excel.',
            resources: [
              { id: 'r1', title: 'Python', provider: 'Kaggle Learn', url: 'https://www.kaggle.com/learn/python', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
              { id: 'r2', title: 'Pandas', provider: 'Kaggle Learn', url: 'https://www.kaggle.com/learn/pandas', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'da-visualization',
        title: 'Visualization & Reporting',
        level: 'Intermediate',
        description: 'Turn analysis into something a manager can act on.',
        skills: [
          {
            id: 'da-powerbi',
            title: 'Power BI',
            type: 'required',
            estimatedTime: '3 weeks',
            description:
              'Build interactive dashboards and reports.',
            resources: [
              { id: 'r1', title: 'Power BI Documentation & Training', provider: 'Microsoft Learn', url: 'https://learn.microsoft.com/en-us/power-bi/', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'da-viz-principles',
            title: 'Data Visualization',
            type: 'recommended',
            estimatedTime: '1–2 weeks',
            description:
              'Pick the right chart, label it clearly and avoid misleading visuals.',
            resources: [
              { id: 'r1', title: 'Data Visualization', provider: 'Kaggle Learn', url: 'https://www.kaggle.com/learn/data-visualization', type: 'Course', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'da-career',
        title: 'Career Preparation',
        level: 'Advanced',
        description: 'Prove your skills with real analysis.',
        skills: [
          {
            id: 'da-projects',
            title: 'Portfolio Projects',
            type: 'required',
            estimatedTime: '4+ weeks',
            description:
              'Analyse 2–3 real datasets end to end, ideally Nepali ones (e.g. NEPSE prices, tourism arrivals, census data) and publish the results.',
            resources: [
              { id: 'r1', title: 'Kaggle Datasets', provider: 'Kaggle', url: 'https://www.kaggle.com/datasets', type: 'Website', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'da-certificate',
            title: 'Structured Certificate',
            type: 'optional',
            estimatedTime: '3–6 months',
            description:
              'A guided programme that covers the whole path, useful if you want one structured course and a certificate.',
            resources: [
              { id: 'r1', title: 'Google Data Analytics Certificate', provider: 'Coursera', url: 'https://www.coursera.org/professional-certificates/google-data-analytics', type: 'Course', cost: 'Paid', language: 'English', source: 'Global' },
            ],
          },
        ],
      },
    ],
  },

  'ui-ux-designer': {
    title: 'UI/UX Designer',
    description:
      'Learn to research users, design interfaces in Figma and test whether they actually work.',

    sections: [
      {
        id: 'ux-foundations',
        title: 'Foundations',
        level: 'Beginner',
        description: 'The principles every good interface follows.',
        skills: [
          {
            id: 'ux-principles',
            title: 'Design Principles',
            type: 'required',
            estimatedTime: '2 weeks',
            description:
              'Usability heuristics, visual hierarchy, spacing, colour and typography basics.',
            resources: [
              { id: 'r1', title: '10 Usability Heuristics', provider: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/', type: 'Article', cost: 'Free', language: 'English', source: 'Global' },
              { id: 'r2', title: 'Laws of UX', provider: 'lawsofux.com', url: 'https://lawsofux.com/', type: 'Website', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'ux-research',
            title: 'User Research',
            type: 'required',
            estimatedTime: '2 weeks',
            description:
              'Interview users, define their problems and turn findings into design decisions.',
            resources: [
              { id: 'r1', title: 'UX Research articles', provider: 'Nielsen Norman Group', url: 'https://www.nngroup.com/topic/research-methods/', type: 'Article', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'ux-design',
        title: 'Designing',
        level: 'Intermediate',
        description: 'From rough sketches to polished screens.',
        skills: [
          {
            id: 'ux-wireframing',
            title: 'Wireframing',
            type: 'required',
            estimatedTime: '1–2 weeks',
            description:
              'Sketch layouts quickly before spending time on visuals.',
            resources: [
              { id: 'r1', title: 'Wireframing Guide', provider: 'Balsamiq', url: 'https://balsamiq.com/learn/', type: 'Article', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'ux-figma',
            title: 'Figma',
            type: 'required',
            estimatedTime: '3 weeks',
            description:
              'Frames, auto layout, components and styles in the industry-standard design tool.',
            resources: [
              { id: 'r1', title: 'Figma Help Center & Tutorials', provider: 'Figma', url: 'https://help.figma.com/', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
          {
            id: 'ux-prototyping',
            title: 'Prototyping',
            type: 'recommended',
            estimatedTime: '1–2 weeks',
            description:
              'Link screens into clickable prototypes that feel like the real product.',
            resources: [
              { id: 'r1', title: 'Figma Help Center: Prototyping', provider: 'Figma', url: 'https://help.figma.com/', type: 'Documentation', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'ux-validate',
        title: 'Validating Designs',
        level: 'Intermediate',
        description: 'Check designs with real people before they get built.',
        skills: [
          {
            id: 'ux-testing',
            title: 'Usability Testing',
            type: 'required',
            estimatedTime: '1–2 weeks',
            description:
              'Watch users try your prototype, find where they struggle and fix it.',
            resources: [
              { id: 'r1', title: 'Usability Testing 101', provider: 'Nielsen Norman Group', url: 'https://www.nngroup.com/articles/usability-testing-101/', type: 'Article', cost: 'Free', language: 'English', source: 'Global' },
            ],
          },
        ],
      },

      {
        id: 'ux-career',
        title: 'Career Preparation',
        level: 'Advanced',
        description: 'Show how you think, not just how screens look.',
        skills: [
          {
            id: 'ux-portfolio',
            title: 'Portfolio & Case Studies',
            type: 'required',
            estimatedTime: '4+ weeks',
            description:
              'Write 2–3 case studies showing the problem, your research, your decisions and the result. Redesigning a Nepali app or website you use is a strong starting project.',
            resources: [
              { id: 'r1', title: 'Google UX Design Certificate', provider: 'Coursera', url: 'https://www.coursera.org/professional-certificates/google-ux-design', type: 'Course', cost: 'Paid', language: 'English', source: 'Global' },
            ],
          },
        ],
      },
    ],
  },
}
