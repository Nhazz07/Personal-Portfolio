const km = {
  nav: {
    location: 'ភ្នំពេញ',
    projects: 'គម្រោង',
    skills: 'ជំនាញ',
    experience: 'បទពិសោធន៍',
    repos: 'Repos',
    contact: 'ទំនាក់ទំនង',
    talk: 'មកជជែកគ្នា',
  },
  language: {
    english: 'English',
    khmer: 'ខ្មែរ',
    switchToEnglish: 'ប្តូរទៅភាសាអង់គ្លេស',
    switchToKhmer: 'ប្តូរទៅភាសាខ្មែរ',
  },
  accessibility: {
    closeMenu: 'បិទម៉ឺនុយ',
    openMenu: 'បើកម៉ឺនុយ',
    switchToLight: 'ប្តូរទៅរូបរាងភ្លឺ',
    switchToDark: 'ប្តូរទៅរូបរាងងងឹត',
    scrollToTop: 'ត្រឡប់ទៅខាងលើ',
    closeModal: 'បិទផ្ទាំង',
    downloadResume: 'ទាញយកប្រវត្តិរូប PDF',
  },
  hero: {
    status: 'អាចទទួលឱកាសហាត់ការ Backend វិស័យធនាគារ',
    role: 'អ្នកអភិវឌ្ឍ Backend (Java & Spring Boot) · Full-Stack',
    intro:
      'និស្សិតវិស្វកម្មសូហ្វវែរឆ្នាំទី 3 នៅសាកលវិទ្យាល័យ Limkokwing រាជធានីភ្នំពេញ។ ខ្ញុំបង្កើត REST API ដោយ Java, Spring Boot និង MySQL រួមទាំងគេហទំព័រ E-Commerce Full-Stack ដោយ React និងគ្រប់គ្រងហាង Anteiku Shop ក្រៅម៉ោងសិក្សា។',
    resume: 'ប្រវត្តិរូប (PDF)',
    downloadPdf: 'ទាញយក PDF',
    openInNewTab: 'បើកក្នុងផ្ទាំងថ្មី',
    resumeModalTitle: 'Sum Panha — ប្រវត្តិរូប (PDF)',
    viewProjects: 'មើលស្នាដៃ',
    imageAlt: 'រូបភាពរបស់ Sum Panha',
    cardSubtitle: 'វិស្វកម្មសូហ្វវែរ · សាកលវិទ្យាល័យ Limkokwing',
    available: 'អាចទទួលការងារ',
    copy: 'ចម្លង',
    copied: 'បានចម្លង',
    facts: [
      { label: 'សាកលវិទ្យាល័យ', value: 'Limkokwing (2024–2028)' },
      { label: 'គោលដៅ', value: 'ហាត់ការ Backend ធនាគារ' },
      { label: 'អាជីវកម្ម', value: 'ស្ថាបនិក Anteiku Shop' },
      { label: 'ទីតាំង', value: 'ភ្នំពេញ, កម្ពុជា' },
    ],
  },
  projects: {
    eyebrow: 'ស្នាដៃសំខាន់ៗ',
    title: 'គម្រោងដែលបានបង្កើត',
    subtitle: 'ប្រព័ន្ធ Backend API គេហទំព័រ E-Commerce Full-Stack និង Database — ចុចលើកាតណាមួយដើម្បីមើលស្ថាបត្យកម្ម។',
    code: 'កូដ',
    liveDemo: 'ផ្ទាល់',
    apiDocs: 'ឯកសារ API',
    architecture: 'ស្ថាបត្យកម្ម',
    details: 'ព័ត៌មានលម្អិត',
    schema: 'Schema',
    modalArchitecture: 'ស្ថាបត្យកម្មប្រព័ន្ធ',
    modalEndpoints: 'Endpoints និង Schema សំខាន់ៗ',
    modalHighlights: 'កំណត់ចំណាំវិស្វកម្ម',
    viewGithub: 'គណនី GitHub',
    privateRepo: 'គម្រោងសិក្សា / ផ្ទាល់ខ្លួន',
    previewAlt: 'រូបភាពមើលជាមុននៃគម្រោង',
    filters: {
      all: 'ទាំងអស់',
      backend: 'Backend',
      fullstack: 'Full Stack',
      frontend: 'Frontend',
    },
    statuses: {
      live: 'ផ្ទាល់',
      backend: 'Backend',
      fullstack: 'Full Stack',
      inProgress: 'កំពុងធ្វើ',
    },
    items: {
      'bank-system': {
        title: 'ប្រព័ន្ធគ្រប់គ្រងធនាគារ',
        description:
          'ប្រព័ន្ធគណនីធនាគារ ដាក់ប្រាក់ ផ្ទេរប្រាក់ និងកំណត់ត្រាប្រតិបត្តិការដោយ Java សម្រាប់ជាមូលដ្ឋានសេវាកម្ម Spring Boot។',
        highlights: [
          'ផ្ទៀងផ្ទាត់សមតុល្យ និងការផ្ទេរប្រាក់តាមគោលការណ៍ ACID',
          'រក្សាកំណត់ត្រាប្រតិបត្តិការដាក់ និងដកប្រាក់សម្រាប់ត្រួតពិនិត្យ',
          'រចនាស្រទាប់ OOP Service ស្អាតសម្រាប់ពង្រីកជា Spring Boot REST API',
        ],
      },
      'ecommerce-store': {
        title: 'គេហទំព័រ E-Commerce Full-Stack',
        description:
          'ហាងអនឡាញពេញលេញ មានការស្វែងរកទំនិញ កន្ត្រកទំនិញ ការចូលគណនី និងដំណើរការបញ្ជាទិញ។',
        highlights: [
          'ប្រព័ន្ធពេញលេញភ្ជាប់ផ្ទាំងហាង Responsive ទៅកាន់ Relational Database',
          'ប្រព័ន្ធគណនី កន្ត្រកទំនិញ និងដំណើរការបញ្ជាទិញច្បាស់លាស់',
          'REST API សម្រាប់ផលិតផល ស្តុក និងការបញ្ជាទិញជាមួយការគ្រប់គ្រងកំហុស',
        ],
      },
      reiatsu: {
        title: 'Reiatsu',
        description:
          'គេហទំព័រកាតាឡុក Anime ទាញទិន្នន័យផ្ទាល់ពី Jikan REST API មានការស្វែងរក និងតម្រងប្រភេទរឿង។',
        highlights: [
          'ភ្ជាប់ Jikan v4 REST API ផ្ទាល់ ជាមួយការស្វែងរករហ័ស',
          'ផ្ទាំងកាតបង្ហាញព័ត៌មានរឿង ពិន្ទុ និងតួអង្គ Responsive',
          'ដាក់ដំណើរការផ្ទាល់លើ Vercel ជាមួយល្បឿនលឿន',
        ],
      },
      'hotel-db': {
        title: 'Database កក់បន្ទប់សណ្ឋាគារ',
        description:
          'ការរចនា Schema MySQL តាមស្តង់ដារ 3NF និងម៉ូឌុល Java សម្រាប់គ្រប់គ្រងភ្ញៀវ បន្ទប់ និងការកក់។',
        highlights: [
          'តារាងតាមស្តង់ដារ 3NF កាត់បន្ថយទិន្នន័យស្ទួន',
          'កំណត់ Primary/Foreign Key តឹងរ៉ឹងរវាងភ្ញៀវ បន្ទប់ និងការកក់',
          'SQL Queries ការពារការកក់បន្ទប់ជាន់ថ្ងៃគ្នា',
        ],
      },
      'anteiku-dashboard': {
        title: 'ផ្ទាំងគ្រប់គ្រង Anteiku Shop',
        description:
          'ឧបករណ៍គ្រប់គ្រងស្តុក ការបញ្ជាទិញ និងផលិតផលនាំចូលពី 1688.com សម្រាប់ហាង Anime របស់ខ្ញុំ។',
        highlights: [
          'ពិនិត្យស្ថានភាពការបញ្ជាទិញ និងចំនួនស្តុកនៅកន្លែងតែមួយ',
          'សម្រួលដំណើរការនាំចូលពី 1688.com និងការកំណត់តម្លៃក្នុងស្រុក',
          'បង្កើតដោយ React Component ដែលងាយភ្ជាប់ទៅ Backend API',
        ],
      },
      'student-system': {
        title: 'ផ្ទាំងគ្រប់គ្រងនិស្សិត',
        description:
          'Interface ដោយ React សម្រាប់គ្រប់គ្រងប្រវត្តិនិស្សិត ការចុះឈ្មោះមុខវិជ្ជា និងស្វែងរកកំណត់ត្រាសិក្សា។',
        highlights: [
          'បញ្ជីនិស្សិតដែលអាចស្វែងរក និងចម្រោះស្ថានភាពបានភ្លាមៗ',
          'តារាង និងទម្រង់បញ្ចូលទិន្នន័យដោយ Tailwind CSS',
          'រចនាស្រទាប់ API Client ត្រៀមភ្ជាប់ជាមួយ Spring Boot Backend',
        ],
      },
      'solar-system': {
  title: 'ប្រព័ន្ធទិដ្ឋភាពទូទៅនៃប្រព័ន្ធព្រះអាទិត្យ',
  description:
    'កម្មវិធីបង្ហាញរូបភាពអន្តរកម្មដែលស្វែងយល់ពីគន្លងភព ភពនានា និងទិន្នន័យប្រព័ន្ធព្រះអាទិត្យក្នុងពេលជាក់ស្តែង។',
  highlights: [
    'ការធ្វើត្រាប់តាមគន្លងគោចរអន្តរកម្ម ជាមួយការកំណត់ល្បឿន និងការពង្រីក-បង្រួមតាមតម្រូវការ',
    'ព័ត៌មានលម្អិតអំពីភពនីមួយៗ រួមមានម៉ាស សមាសធាតុបរិយាកាស និងចំនួនព្រះចន្ទ',
    'ផ្ទាំងប្រើប្រាស់បែបងងឹត (Dark-mode) ដែលបត់បែនតាមគ្រប់ទំហំអេក្រង់ សម្រាប់ការរុករកយ៉ាងរលូនទាំងលើកុំព្យូទ័រ និងទូរស័ព្ទ',
  ],
},
    },
  },
  skills: {
    eyebrow: 'បច្ចេកវិទ្យា',
    title: 'ឧបករណ៍ដែលខ្ញុំប្រើ',
    subtitle: 'រៀបចំតាមផ្នែក ដើម្បីងាយស្រួលមើលជំនាញ Backend, Database, Frontend និង DevOps របស់ខ្ញុំ។',
    categories: {
      backend: 'Backend និង Database',
      frontend: 'Frontend',
      tools: 'DevOps និងឧបករណ៍',
      core: 'ភាសាស្នូល និង VCS',
    },
  },
  experience: {
    eyebrow: 'បទពិសោធន៍ និងការសិក្សា',
    openFor: 'អាចទទួលយក',
    viewProjects: 'មើលគម្រោងដែលពាក់ព័ន្ធ',
    availability: ['ហាត់ការ Backend', 'អ្នកអភិវឌ្ឍ Junior', 'Freelance'],
    rows: [
      {
        period: '2026 — បច្ចុប្បន្ន',
        title: 'អ្នកអភិវឌ្ឍ Backend',
        subtitle: 'Java & Spring Boot REST API, MySQL/PostgreSQL, ការផ្ទៀងផ្ទាត់គណនី និងស្ថាបត្យកម្មស្អាត',
        projectCategory: 'backend',
      },
      {
        period: '2024 — បច្ចុប្បន្ន',
        title: 'ស្ថាបនិក, Anteiku Shop',
        subtitle: 'ប្រតិបត្តិការ E-Commerce នាំចូលពី 1688.com ដឹកជញ្ជូន និងឧបករណ៍ React',
        projectCategory: 'fullstack',
      },
      {
        period: '2024 — 2028',
        title: 'បរិញ្ញាបត្រវិស្វកម្មសូហ្វវែរ',
        subtitle: 'សាកលវិទ្យាល័យ Limkokwing, ភ្នំពេញ — OOP, Data Structures & Databases',
        projectCategory: 'all',
      },
      {
        period: '2023 — 2024',
        title: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (Bac II — និទ្ទេស B)',
        subtitle: 'សាលា Krou Yeung',
        projectCategory: null,
      },
    ],
  },
  repos: {
    eyebrow: 'សកម្មភាព និង GitHub Repos',
    viewAll: 'មើលទាំងអស់',
    updated: 'កែប្រែ',
    emptyDesc: 'កូដប្រភពនៅលើ GitHub',
    active: 'សកម្ម',
    contributions: 'ការរួមចំណែកក្នុងឆ្នាំចុងក្រោយ',
    recentGraph: 'ក្រាហ្វសកម្មភាពថ្មីៗ',
  },
  contact: {
    eyebrow: 'ទំនាក់ទំនង',
    title: 'មកជជែកគ្នា',
    note:
      'កំពុងស្វែងរកនិស្សិតហាត់ការ Java & Spring Boot ឬ Full-Stack នៅភ្នំពេញ? សូមផ្ញើអ៊ីមែលផ្ទាល់ ឬផ្ញើសារទីនេះ — ខ្ញុំឆ្លើយតបរហ័ស។',
    nameLabel: 'ឈ្មោះ',
    emailLabel: 'អ៊ីមែល',
    messageLabel: 'សារ',
    name: 'ឈ្មោះរបស់អ្នក',
    email: 'you@company.com',
    message: 'ព័ត៌មានអំពីតួនាទី ការហាត់ការ ឬគម្រោង...',
    send: 'ផ្ញើសារ',
    sending: 'កំពុងផ្ញើ...',
    success: 'ផ្ញើសារបានជោគជ័យ! អរគុណសម្រាប់ការទាក់ទង — ខ្ញុំនឹងឆ្លើយតបវិញឆាប់ៗ។',
    error: 'មិនអាចផ្ញើសារបានទេ។ សូមផ្ញើអ៊ីមែលមក sumpanha1460@gmail.com ផ្ទាល់។',
    copy: 'ចម្លង',
    copied: 'បានចម្លង!',
  },
  footer: {
    description: 'និស្សិតវិស្វកម្មសូហ្វវែរ បង្កើតប្រព័ន្ធ Backend ដោយ Java & Spring Boot និងកម្មវិធី Full-Stack។',
    builtWith: 'ភ្នំពេញ, កម្ពុជា។',
  },
}

export default km
