const km = {
  nav: {
    home: 'ទំព័រដើម',
    about: 'អំពីខ្ញុំ',
    projects: 'គម្រោង',
    skills: 'ជំនាញ',
    experience: 'បទពិសោធន៍',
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
  },
  hero: {
    statusBadge: 'បើកចំហសម្រាប់ឱកាសហាត់ការ Backend វិស័យធនាគារ',
    greeting: 'សួស្តី ខ្ញុំឈ្មោះ',
    roles: [
      'អ្នកអភិវឌ្ឍ Backend ជាមួយ Java និង Spring Boot',
      'អ្នកអភិវឌ្ឍ Full-Stack',
      'អ្នកអភិវឌ្ឍ React និង Tailwind CSS',
      'វិស្វករដែលមានបំណងចូលវិស័យធនាគារ',
    ],
    description:
      'និស្សិតវិស្វកម្មសូហ្វវែរនៅសាកលវិទ្យាល័យ Limkokwing ដែលបង្កើតប្រព័ន្ធ Backend API ដោយប្រើ Java, Spring Boot និង MySQL រួមជាមួយ Frontend ដោយ React ដើម្បីស្វែងរកឱកាសហាត់ការក្នុងវិស័យធនាគារ។',
    resume: 'ទាញយកប្រវត្តិរូប',
    viewProjects: 'មើលគម្រោង',
    contactMe: 'ទាក់ទងខ្ញុំ',
    imageAlt: 'រូបភាពរបស់ Sum Panha',
    cardSubtitle: 'វិស្វកម្មសូហ្វវែរ • សាកលវិទ្យាល័យ Limkokwing',
    available: 'អាចទទួលការងារ',
    codeStatus: '200 OK • Spring Boot 3 • MySQL',
  },
  about: {
    eyebrow: 'អំពីខ្ញុំ',
    title: 'ស្វែងយល់បន្តិចអំពីដំណើររបស់ខ្ញុំ',
    subtitle: 'ផ្តោតលើ Backend មានជំនាញ Frontend និងចូលចិត្តស្វែងយល់ជានិច្ច។',
    student: 'និស្សិតវិស្វកម្មសូហ្វវែរ',
    paragraphs: [
      'ខ្ញុំជានិស្សិតវិស្វកម្មសូហ្វវែរ ដែលចាប់ផ្តើមស្រឡាញ់ការសរសេរកូដតាមរយៈមូលដ្ឋាន Java និង C++។ ចាប់តាំងពីពេលនោះមក ខ្ញុំបានបង្កើតគម្រោងជាច្រើន ចាប់ពីកម្មវិធីធនាគារក្នុង Console រហូតដល់ Frontend ដោយប្រើ React។ បច្ចុប្បន្ន ខ្ញុំកំពុងផ្តោតលើការអភិវឌ្ឍ Backend ជាមួយ Java និង Spring Boot ដោយមានគោលដៅចូលធ្វើការក្នុងវិស័យធនាគារ។',
      'ក្រៅពីការសិក្សា ខ្ញុំក៏គ្រប់គ្រង Anteiku Shop ដែលជាអាជីវកម្មលក់ផលិតផល Anime នៅកម្ពុជា។ បទពិសោធន៍នេះបានបង្រៀនខ្ញុំអំពីការគ្រប់គ្រងប្រតិបត្តិការ ស្តុកទំនិញ និងការកសាងទំនុកចិត្តជាមួយអតិថិជន។',
    ],
    viewJourney: 'មើលបទពិសោធន៍របស់ខ្ញុំ',
    cards: [
      {
        title: 'សាកលវិទ្យាល័យ',
        text: 'បរិញ្ញាបត្រវិស្វកម្មសូហ្វវែរនៅសាកលវិទ្យាល័យ Limkokwing ប្រទេសកម្ពុជា (2024–2028)។',
      },
      {
        title: 'គោលដៅបច្ចុប្បន្ន',
        text: 'ស្វែងរកឱកាសហាត់ការផ្នែក Backend ក្នុងវិស័យធនាគារ ដោយធ្វើការជាមួយ Java និង Spring Boot។',
      },
      {
        title: 'ដំណើរសិក្សា',
        text: 'ចាប់ផ្តើមពីមូលដ្ឋាន Java និង C++ បន្តទៅការអភិវឌ្ឍ Web ជាមួយ React ហើយបច្ចុប្បន្នកំពុងពង្រឹង Spring Boot និងការរចនា Database។',
      },
      {
        title: 'គោលដៅបន្ត',
        text: 'ពង្រឹងសុវត្ថិភាព REST API ការបង្កើនប្រសិទ្ធភាព PostgreSQL/MySQL ការប្រើប្រាស់ Docker និងស្ថាបត្យកម្មប្រព័ន្ធស្អាត។',
      },
    ],
  },
  projects: {
    eyebrow: 'គម្រោង',
    title: 'ស្នាដៃសំខាន់ៗ',
    subtitle: 'ប្រព័ន្ធ Backend, Database និងកម្មវិធី Web Full-Stack ពីគម្រោងសិក្សា និងការអភិវឌ្ឍផ្ទាល់ខ្លួន។',
    code: 'GitHub',
    liveDemo: 'មើលផ្ទាល់',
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
      live: 'ដំណើរការផ្ទាល់',
      backend: 'Backend',
      inProgress: 'កំពុងអភិវឌ្ឍ',
    },
    items: {
      'bank-system': {
        title: 'ប្រព័ន្ធគ្រប់គ្រងធនាគារ',
        description:
          'កម្មវិធី Java ដែលអនុវត្តប្រតិបត្តិការស្នូលរបស់ធនាគារ ដូចជា បង្កើតគណនី ដាក់ប្រាក់ ដកប្រាក់ ផ្ទេរប្រាក់ និងប្រវត្តិប្រតិបត្តិការ ដើម្បីជាមូលដ្ឋានសម្រាប់សេវាកម្ម Spring Boot។',
      },
      reiatsu: {
        title: 'Reiatsu',
        description:
          'គេហទំព័រស្វែងរក Anime ដែលទាញទិន្នន័យផ្ទាល់ពី Jikan API មានមុខងារស្វែងរករហ័ស តម្រងប្រភេទ និងកាតាឡុករឿង និងតួអង្គដែលដំណើរការល្អលើគ្រប់អេក្រង់។',
      },
      'anteiku-dashboard': {
        title: 'ផ្ទាំងគ្រប់គ្រង Anteiku Shop',
        description:
          'ផ្ទាំងគ្រប់គ្រងសម្រាប់អាជីវកម្មផលិតផល Anime របស់ខ្ញុំ ដើម្បីគ្រប់គ្រងស្តុក ការបញ្ជាទិញ និងផលិតផលនាំចូលពី 1688.com សម្រាប់ទីផ្សារកម្ពុជា។',
      },
      'hotel-db': {
        title: 'Database កក់បន្ទប់សណ្ឋាគារ',
        description:
          'ការរចនា Schema MySQL ដែលមានរចនាសម្ព័ន្ធត្រឹមត្រូវ និងម៉ូឌុល Java សម្រាប់គ្រប់គ្រងបន្ទប់ ទិន្នន័យភ្ញៀវ និងការកក់បន្ទប់ដោយមានទំនាក់ទំនង Foreign Key ច្បាស់លាស់។',
      },
      'student-system': {
        title: 'Frontend ប្រព័ន្ធគ្រប់គ្រងនិស្សិត',
        description:
          'ផ្ទាំងគ្រប់គ្រង React សម្រាប់គ្រប់គ្រងប្រវត្តិនិស្សិត ការចុះឈ្មោះមុខវិជ្ជា វត្តមាន និងការស្វែងរកកំណត់ត្រាសិក្សាបានយ៉ាងងាយស្រួល។',
      },
      portfolio: {
        title: 'Portfolio ផ្ទាល់ខ្លួន',
        description:
          'គេហទំព័រនេះ — Portfolio ពីរភាសា (អង់គ្លេស/ខ្មែរ) ដែលគាំទ្ររូបរាងងងឹត និងភ្លឺ បង្កើតដោយ React, Vite, Tailwind CSS និង Framer Motion។',
      },
    },
  },
  skills: {
    eyebrow: 'ជំនាញ',
    title: 'ឧបករណ៍ដែលខ្ញុំប្រើសម្រាប់បង្កើតកម្មវិធី',
    subtitle: 'រៀបចំតាមផ្នែក ដើម្បីងាយស្រួលពិនិត្យមើលជំនាញ Backend, Frontend និងឧបករណ៍អភិវឌ្ឍរបស់ខ្ញុំ។',
    categories: {
      backend: 'Backend និង Database',
      frontend: 'Frontend',
      tools: 'DevOps និងឧបករណ៍',
      core: 'ភាសាស្នូល និង VCS',
    },
  },
  experience: {
    eyebrow: 'បទពិសោធន៍',
    title: 'អ្វីដែលខ្ញុំកំពុងធ្វើ',
    subtitle: 'ការអនុវត្តផ្នែក Backend ការគ្រប់គ្រងអាជីវកម្ម និងគម្រោងវិស្វកម្មសូហ្វវែរនៅសាកលវិទ្យាល័យ។',
    items: {
      backend: {
        role: 'អ្នកអភិវឌ្ឍ Backend',
        org: 'គម្រោង Java និង Spring Boot',
        period: '2026 — បច្ចុប្បន្ន',
        description:
          'បង្កើតសេវាកម្ម Backend ដោយប្រើ Java និង Spring Boot ដោយផ្តោតលើការរចនា RESTful API ការភ្ជាប់ MySQL/PostgreSQL ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណ និងស្ថាបត្យកម្មស្អាត។',
      },
      anteiku: {
        role: 'ស្ថាបនិក និងគ្រប់គ្រងប្រតិបត្តិការ',
        org: 'Anteiku Shop (អាជីវកម្ម E-Commerce)',
        period: '2024 — បច្ចុប្បន្ន',
        description:
          'គ្រប់គ្រងហាងលក់ផលិតផល Anime នៅកម្ពុជា — ការបញ្ជាទិញពី 1688.com តាមដានការបញ្ជាទិញ កំណត់តម្លៃ ថែទាំអតិថិជន និងបង្កើតឧបករណ៍ React ផ្ទាល់ខ្លួនសម្រាប់គ្រប់គ្រងស្តុក។',
      },
      fullstack: {
        role: 'អ្នកអភិវឌ្ឍ Full-Stack និងគម្រោងសិក្សា',
        org: 'សាកលវិទ្យាល័យ Limkokwing និងគម្រោងផ្ទាល់ខ្លួន',
        period: '2024 — បច្ចុប្បន្ន',
        description:
          'អនុវត្ត OOP រចនាសម្ព័ន្ធទិន្នន័យ ការរចនា Relational Database និងការអភិវឌ្ឍ React លើគម្រោងសាកលវិទ្យាល័យ និងកម្មវិធី Web ជាក់ស្តែង។',
      },
    },
    openToOpportunities: 'បើកចំហសម្រាប់ឱកាសការងារ',
    currentlyAvailable: 'បច្ចុប្បន្នអាចទទួលយក',
    availability: ['ហាត់ការផ្នែក Backend', 'អ្នកអភិវឌ្ឍកម្រិត Junior', 'គម្រោង Freelance'],
  },
  education: {
    eyebrow: 'ការសិក្សា',
    title: 'ប្រវត្តិសិក្សា',
    subtitle: 'មូលដ្ឋានវិទ្យាសាស្ត្រកុំព្យូទ័រដែលជួយជំរុញការងារវិស្វកម្មរបស់ខ្ញុំ។',
    items: {
      bachelor: {
        degree: 'បរិញ្ញាបត្រវិស្វកម្មសូហ្វវែរ',
        description:
          'សិក្សាអំពីមូលដ្ឋាន OOP រចនាសម្ព័ន្ធទិន្នន័យ គណិតវិទ្យាដាច់ខាត Relational Database និងការអភិវឌ្ឍ Web Full-Stack ដោយផ្តោតសំខាន់លើប្រព័ន្ធ Backend។',
      },
      highschool: {
        degree: 'សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (Bac II — និទ្ទេស B)',
        description:
          'បានបញ្ចប់ការប្រឡងថ្នាក់ជាតិ Bac II ដោយទទួលបាននិទ្ទេស B ដែលជាមូលដ្ឋានវិន័យ និងគណិតវិទ្យារឹងមាំសម្រាប់វិស្វកម្មសូហ្វវែរ។',
      },
    },
  },
  services: {
    eyebrow: 'សេវាកម្ម',
    title: 'អ្វីដែលខ្ញុំអាចជួយបាន',
    subtitle: 'បម្លែងគំនិតទៅជាសូហ្វវែរដែលអាចទុកចិត្តបាន ងាយថែទាំ និងងាយស្រួលប្រើ។',
    relatedProjects: 'មើលគម្រោងដែលពាក់ព័ន្ធ',
    alwaysLearning: 'រៀនសូត្រជានិច្ច',
    statementTitle: 'បង្កើតថ្ងៃនេះ អភិវឌ្ឍឱ្យកាន់តែប្រសើរថ្ងៃស្អែក។',
    statement:
      'គោលដៅរបស់ខ្ញុំមិនមែនគ្រាន់តែសរសេរកូដនោះទេ។ ខ្ញុំចង់យល់ពីរបៀបដែលប្រព័ន្ធដំណើរការ បង្កើតវាឱ្យបានត្រឹមត្រូវ និងបន្តអភិវឌ្ឍខ្លួនឯង។',
    items: [
      {
        title: 'ការអភិវឌ្ឍ Backend',
        description: 'បង្កើតសេវាកម្ម REST ដោយ Java និង Spring Boot ជាមួយស្ថាបត្យកម្មច្បាស់លាស់ និងងាយថែទាំ។',
      },
      {
        title: 'ការអភិវឌ្ឍ Frontend',
        description: 'បង្កើត Interface ស្អាត និង Responsive ដោយប្រើ React និង Tailwind CSS។',
      },
      {
        title: 'ការរចនា Database',
        description: 'រៀបចំ Schema MySQL និង PostgreSQL ដែលមានរចនាសម្ព័ន្ធល្អ និងសមស្របនឹងការប្រើប្រាស់ជាក់ស្តែង។',
      },
      {
        title: 'ការភ្ជាប់ REST API',
        description: 'ភ្ជាប់ Frontend ទៅកាន់ API ភាគីទីបី ឬ API ផ្ទាល់ខ្លួន ជាមួយការគ្រប់គ្រងស្ថានភាពទាញយក និងកំហុសត្រឹមត្រូវ។',
      },
      {
        title: 'គេហទំព័រ Responsive',
        description: 'រៀបចំ Layout ផ្តោតលើ Mobile ដែលគាំទ្ររូបរាងងងឹត/ភ្លឺ និងដំណើរការល្អលើគ្រប់អេក្រង់។',
      },
      {
        title: 'ការថែទាំ និងកែលម្អកូដ',
        description: 'កែបញ្ហា បង្កើនល្បឿន និងបន្ថែមមុខងារថ្មីៗសម្រាប់ Codebase ដែលមានស្រាប់។',
      },
    ],
  },
  statistics: ['គម្រោងសំខាន់ៗ', 'បច្ចេកវិទ្យា និងឧបករណ៍', 'Repository នៅ GitHub', 'ឆ្នាំនៃការសរសេរកូដ'],
  testimonials: {
    eyebrow: 'មតិយោបល់',
    title: 'អ្វីដែលអ្នកដទៃនិយាយ',
    subtitle: 'មតិយោបល់ពីអ្នកណែនាំ និងអ្នកសហការ។',
    items: [],
  },
  contact: {
    eyebrow: 'ទំនាក់ទំនង',
    title: 'តោះបង្កើតអ្វីមួយជាមួយគ្នា',
    subtitle: 'កំពុងស្វែងរកនិស្សិតហាត់ការ Backend ឬអ្នកសហការ? សូមផ្ញើសារមកខ្ញុំបានគ្រប់ពេល។',
    nameLabel: 'ឈ្មោះ',
    emailLabel: 'អ៊ីមែល',
    messageLabel: 'សារ',
    name: 'ឈ្មោះរបស់អ្នក',
    email: 'you@example.com',
    message: 'ប្រាប់ខ្ញុំអំពីឱកាសហាត់ការ ការងារ ឬគម្រោង...',
    send: 'ផ្ញើសារ',
    sending: 'កំពុងផ្ញើ...',
    success: 'ផ្ញើសារបានជោគជ័យ! អរគុណសម្រាប់ការទាក់ទង — ខ្ញុំនឹងឆ្លើយតបវិញឆាប់ៗ។',
    error: 'មិនអាចផ្ញើសារបានទេ។ សូមព្យាយាមម្តងទៀត ឬផ្ញើអ៊ីមែលមកខ្ញុំផ្ទាល់។',
    directEmail: 'ឬទាក់ទងមកខ្ញុំផ្ទាល់',
  },
  footer: {
    description: 'និស្សិតវិស្វកម្មសូហ្វវែរ ដែលបង្កើតប្រព័ន្ធ Backend ជាមួយ Java & Spring Boot និងកម្មវិធី React។',
    builtWith: 'បង្កើតដោយ React, Vite និង Tailwind CSS។',
  },
}

export default km
