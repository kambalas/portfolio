const info = {
  // ============ MAIN DETAILS ============
  main: {
    name: 'Ugnius Motiejunas',
    nameNative: 'Ugnius Motiejūnas',
    description:
      'Freelance engineer for AI chatbots, 3D product configurators and complete web and iOS apps, from the first sketch to release. Before that: banking microservices at Danske Bank. Recent work: Trimata, 3D configurators for manufacturers, and Bonder, an events platform and iOS app with 12.7k visitors in its first three months.',
    role: 'Full-Stack AI Engineer',
    shortRole: 'AI Engineer',
    // A painter and a ballroom dancer share this name; search engines and AI
    // assistants mix them up unless the site says who is who.
    disambiguation:
      'This is the site of Ugnius Motiejunas the software engineer, not the Lithuanian painter or the ballroom dancer of the same name.',
    location: 'Vilnius, Lithuania',
    photo: 'photo.webp',
    email: 'motiejunasugnius@gmail.com',
    // Plain, factual third-person bio. Search engines and AI assistants quote
    // this kind of text verbatim, so keep every claim true and specific.
    bio: [
      'Ugnius Motiejunas (Ugnius Motiejūnas) is a freelance full-stack AI engineer from Vilnius, Lithuania. He builds AI chatbots, web and iOS apps, and Trimata (trimata.lt), interactive 3D product configurators and 3D visualisations for manufacturers and online shops.',
      'He built Bonder (bonder.lt), an events discovery platform for Vilnius with a native iOS app on the App Store, which reached 12.7k unique visitors and 200+ registered accounts within its first three months.',
      'Earlier he worked as a software engineer at Danske Bank (C#/.NET microservices, Kafka, Kubernetes) and Nordics Software (Go, React), and interned at Swedbank and Ruptela. In 2026 he spent two months at Network School and three months as a Builder at Lost Astronaut, a venture builder. He holds a BSc in Software Engineering from Vilnius University.',
    ],
  },

  // ============ SITE / SEO ============
  site: {
    url: 'https://udevelops.com',
    // Date the homepage content last changed. Update it with the content, so
    // the sitemap and structured data never claim a change that did not happen.
    updated: '2026-12-23',
    title: 'Ugnius Motiejunas | Freelance Full-Stack AI & 3D Engineer',
    description:
      'Freelance full-stack engineer in Vilnius: AI chatbots, Three.js 3D product configurators, web and iOS apps. Ex-Danske Bank. See the projects and book a call.',
    knowsAbout: [
      'Full-stack development',
      'AI agents and LLM applications',
      'Retrieval-augmented generation (RAG)',
      'Three.js and interactive 3D product configurators',
      'iOS app development',
      'Go',
      'C# / .NET microservices',
      'React and TypeScript',
      'Kubernetes',
      'Technical SEO',
    ],
  },

  // ============ SOCIAL LINKS ============
  socials: {
    twitter: '',
    github: 'https://github.com/kambalas',
    linkedin: 'https://www.linkedin.com/in/ugniusmotiejunas/',
    instagram: '',
    facebook: '',
    upwork: 'https://www.upwork.com/freelancers/~0185a75fd0cba7d271?mp_source=share',
    trimata: 'https://www.trimata.lt/',
    trimataEnglish: 'https://trimata.dev/en/',
    bonder: 'https://bonder.lt/',
    appStore: 'https://apps.apple.com/lt/app/bonder-find-create-events/id6816441636',
  },

  // ============ TESTIMONIALS (real reviews only) ============
  testimonials: [
    {
      quote:
        'Ugnius was great to work with throughout the project. Strong communication, proactive approach, and excellent technical skills. Would definitely work with him again.',
      rating: 5.0,
      project: 'Embeddable AI Chatbot',
      author: 'Donata G.',
      role: 'IT Project Manager, Starkodas',
      source: 'upwork',
      endorsements: ['Committed to Quality', 'Solution Oriented', 'Clear Communicator'],
    },
    {
      quote:
        "I would definitely recommend him to everyone!! Ugnius is new on platform, but after speaking with him it became very clear that he's a real expert! We needed help understanding the development plan and estimates for an AI chatbot, and he explained everything clearly and created a solid roadmap for the project. He was very easy to communicate with, professional, and clearly knows what he's doing.",
      rating: 5.0,
      project: 'AI Chatbot Development Plan With Cost and Timeline Estimate',
      author: 'Sofia O.',
      role: 'Founder, Realfluency',
      source: 'upwork',
      endorsements: ['Clear Communicator', 'Professional'],
    },
  ],

  // ============ PROJECTS ============
  projects: [
    {
      title: 'Bonder: Events Platform & iOS App',
      description:
        'Bonder (bonder.lt) is an events discovery platform for Vilnius: a web app plus a native iOS app on the App Store. I designed, built and grew it solo, from the backend and event import pipeline to SEO and the App Store release. 12.7k unique visitors, 205 registered accounts and 1,068 events listed in its first three months.',
      technologies:
        'TypeScript, Next.js, React Native, Expo, iOS, PostgreSQL, Railway, PostHog, LLM-based event deduplication, Programmatic SEO',
      github: '',
      link: 'https://bonder.lt/',
      appStore: 'https://apps.apple.com/lt/app/bonder-find-create-events/id6816441636',
      image: 'projects/bonder.webp',
      slug: 'bonder',
      updated: '2026-12-23',
      metaTitle: "Bonder: how I built an events platform and iOS app",
      metaDescription: "Case study: an events platform for Vilnius with a web app, a native iOS app and an LLM-assisted import pipeline. 12.7k visitors in the first three months.",
      summary: "Web app, native iOS app and event import pipeline for Vilnius.",
      imageAlt: "Bonder events listing for Vilnius with visitor and account numbers",
      related: ["trimata", "chatbot-widget", "radio-network-console"],
      linkLabel: "Visit bonder.lt",
      details:
        'Bonder is a product I built and shipped end to end as its full-stack engineer. People find what is on in Vilnius today, RSVP, see who else is going and buy tickets; organisers create events and invite friends. Behind it is a pipeline that scrapes and imports events from ticketing sites and venues, deduplicates them with an LLM, and publishes SEO landing pages for seasons, venues and dates. The native iOS app passed App Store review and launched on 29 October 2026. Numbers below are from PostHog and the production database, September to November 2026.',
      stats: [
        { value: '12.7k', label: 'unique visitors' },
        { value: '205', label: 'registered accounts' },
        { value: '29.5k', label: 'pageviews' },
        { value: '1,068', label: 'events listed' },
      ],
      features: [
        'Native iOS app (React Native / Expo) live on the App Store, with push notifications and deep links into events',
        'Event import pipeline: scrapers for ticketing sites and venues, LLM deduplication, and a reviewed import into production',
        'RSVPs, friends, private events with invitations, photo albums and comments',
        'Programmatic SEO: date, venue and seasonal guide pages, IndexNow and Search Console monitoring; Halloween guides reached 1,700+ Google clicks a week',
        'Product analytics funnels in PostHog: install banner, sign-up gate and ticket click-through tracking',
        'Admin console with an inbox for inbound email, moderation and event approval',
      ],
      useCases: [
        {
          title: 'Event discovery',
          description: 'Find what is on tonight in Vilnius by category, map or venue, and see which friends are going.',
        },
        {
          title: 'Organisers',
          description: 'Create public or private events, invite people and collect RSVPs without a ticketing contract.',
        },
        {
          title: 'Venues',
          description: 'Venue pages and party request forms bring event and booking leads to bars and clubs.',
        },
      ],
    },
    {
      title: 'Trimata: Interactive 3D Product Configurators',
      description:
        'Trimata (trimata.lt) is my 3D product studio, started in November 2026. I build browser-based 3D configurators for makers of saunas, kitchens, doors, roofing and decks: buyers choose size, colours and add-ons, see the price, and send a precise specification.',
      technologies: 'Three.js, WebGL, Blender, Next.js, TypeScript, PostHog, Railway',
      github: '',
      link: 'https://trimata.dev/en/',
      image: 'projects/trimata.webp',
      slug: 'trimata',
      service: 'freelance-threejs-developer',
      updated: '2026-12-23',
      metaTitle: "Trimata: 3D product configurators built with Three.js",
      metaDescription: "Trimata is my 3D product studio. Three.js configurators for saunas, kitchens, doors, roofs and decks, with live dimensions, prices and a quote request.",
      summary: "Three.js configurators for made-to-order products, embedded on the maker's own website.",
      imageAlt: "Trimata kitchen configurator with dimensions drawn on the 3D model",
      related: ["bonder", "chatbot-widget", "cocacola-lottery"],
      linkLabel: "Visit trimata.dev",
      details:
        'Trimata turns a manufacturer’s product catalogue into a live 3D configurator that can be embedded on their own website with one line of code. Models are prepared in Blender and rendered in the browser with Three.js, with real dimensions drawn on the model, a price that updates as you pick options, and a summary the buyer sends as a quote request. Working demos on trimata.dev include kitchens, saunas, doors, windows, garage doors, fences, pergolas and a deck calculator.',
      features: [
        'Three.js configurators with real-time materials, dimensions drawn on the model and live pricing',
        'One-line embed for partner websites, plus direct demo links that load 3D only on click to keep pages fast',
        'Blender pipeline from product photos and drawings to optimised web models',
        'Per-visit analytics of what buyers choose, how long the 3D takes to load and where they leave',
        '100+ programmatic SEO pages in Lithuanian and English',
      ],
      useCases: [
        {
          title: 'Manufacturers',
          description: 'Makers of saunas, doors, kitchens and roofing receive a request with the size, options and price already chosen.',
        },
        {
          title: 'E-shops',
          description: '3D product views with AR on product pages, without forcing 3D on every visitor.',
        },
        {
          title: 'Real estate',
          description: 'Interactive building and apartment selectors for developers.',
        },
      ],
    },
    {
      title: 'Embeddable AI Chatbot Widget',
      description:
        "A multi-tenant AI chatbot platform businesses embed on their site to handle support conversations and hand off to a human the moment the bot shouldn't be guessing. Built for Starkodas.",
      technologies:
        'TypeScript, Node.js, Cloud Functions, Firestore Vector Search, Preact, OpenAI, Gemini, Anthropic, Firebase',
      github: '',
      link: '',
      image: 'projects/widget.webp',
      slug: 'chatbot-widget',
      service: 'freelance-ai-chatbot-developer',
      updated: '2026-12-23',
      metaTitle: "AI chatbot widget with RAG and human handoff | Case study",
      metaDescription: "How I built a multi-tenant AI chatbot that answers from a company's own content, calls tools and hands the conversation to a person when it is not sure.",
      summary: "Multi-tenant support chatbot that answers from company content and hands over to a person.",
      imageAlt: "Embeddable AI chatbot widget answering a customer question",
      related: ["whatsapp-chatbot", "bonder", "radio-network-console"],
      details:
        "A multi-tenant AI chatbot platform businesses embed on their site to handle support conversations and hand off to a human the moment the bot shouldn't be guessing. Under the hood it's a genuine tool-calling agent: on every message, the LLM can call real functions (search the knowledge base, check working hours, classify intent) through OpenAI's, Gemini's, or Anthropic's native function-calling, including its own escalate_to_operator tool to hand the conversation to a real person. A rule engine combining similarity of retrieved chunks with uncertainty-phrase detection in the model's own output decides when escalation should happen, so the bot only answers when the knowledge base actually supports the answer.",
      features: [
        'Native LLM tool calling (OpenAI functions, Gemini function declarations, Anthropic tool_use) capped at 3 rounds, with tools for knowledge base search, working-hours check, intent classification, and operator escalation',
        'RAG pipeline: crawled URLs are chunked, embedded, and stored as native Firestore vectors, retrieved by cosine-similarity KNN at query time',
        "Confidence scoring from a hardcoded keyword list, best match score, hit count, and detected uncertainty phrases into a high/medium/low/none signal",
        'Strict, prompt-engineered system prompt that forces exact quoting from retrieved context and an honest "I don\'t know"',
        'Full conversation state machine (bot_active, waiting_for_human, timeout, pending_offline, resolved) wired to Cloud Tasks for timeout handling and notifications',
        'Hard multi-tenant isolation: every Firestore path and security rule is scoped by the auth token, not just by convention',
        "Incremental crawling, so unchanged pages don't get re-embedded on every scheduled crawl",
        'Model-agnostic per tenant: swap between OpenAI, Gemini, and Anthropic',
        'Widget runs in Shadow DOM with idle-time lazy loading, so it does not hold up the host page while it loads',
      ],
      useCases: [
        {
          title: 'Customer Support Automation',
          description:
            "The agent answers from tenant content and calls its own escalation tool the moment it's unsure, instead of guessing or getting stuck.",
        },
        {
          title: 'Lead Qualification',
          description:
            'The widget captures visitor intent in real time and routes warm conversations to operators during business hours, with visual and audio alerts.',
        },
        {
          title: 'Agency / White-Label Deployment',
          description:
            'Tenant isolation at the security-rule level, so one platform can run separate chatbots for many clients.',
        },
        {
          title: 'After-Hours Coverage',
          description:
            'Outside working hours the bot still answers from the knowledge base and falls back to asking for an email address.',
        },
      ],
    },

    {
      title: 'Real-Time Radio Network & Emergency Services Management Console',
      description:
        'A comprehensive fleet and network management console built for PMR/TETRA radio network operators and emergency services. Combines asset administration with real-time monitoring of GPS positions, signal strength, and device status across an entire radio network, all rendered on interactive maps.',
      technologies:
        'React 19, TypeScript, Vite, Material UI, TanStack Query, React Hook Form, Zod, Firebase Auth, Mapbox GL, Axios, i18next',
      github: '',
      link: '',
      image: 'projects/radio.webp',
      slug: 'radio-network-console',
      updated: '2026-12-23',
      metaTitle: "TETRA radio network console with live GPS maps",
      metaDescription: "Management console for TETRA and PMR radio networks and emergency services: live GPS positions, signal strength on Mapbox maps, devices, teams and SDS messages.",
      summary: "Live GPS, signal maps and device administration for TETRA and PMR networks.",
      imageAlt: "Radio network console with base station status and a signal coverage map",
      related: ["chatbot-widget", "bonder", "trimata"],
      details:
        'A comprehensive fleet and network management console built for PMR/TETRA radio network operators and emergency services. Combines asset administration (radio units, base stations, teams, users) with real-time monitoring of GPS positions, signal strength, and device status across an entire radio network, all rendered on interactive maps. Built with a strict service layer architecture and Firebase authenticated API access, designed for NOC teams who need reliable, at-a-glance visibility into distributed hardware.',
      features: [
        'Full CRUD admin console for radio units, companies, teams, users, network types, and Android devices',
        'Real-time GPS and RSSI signal monitoring rendered on Mapbox coverage and heatmap views',
        'Firebase backed authentication with automatic token refresh and retry on expired sessions',
        'Per-protocol network driver metrics for TETRA, NXDN, and AKIS systems',
        'Dedicated ambulance fleet module tracking crew locations and patient care records',
        'SDS messaging and status outbox tracking for auditing device communication',
        'Multi-language support across English, Lithuanian, German, and Spanish',
        'URL driven filtering and pagination for consistent, shareable table views across every domain',
      ],
      useCases: [
        {
          title: 'Network Operations',
          description:
            'Give NOC teams a single view of radio unit health, coverage, and signal strength across a whole service area, cutting the time it takes to diagnose connectivity issues.',
        },
        {
          title: 'Emergency Fleet Coordination',
          description:
            'Track ambulance crews and their equipment in real time, tying GPS position and patient care data to the radios assigned to each vehicle.',
        },
        {
          title: 'Device and User Administration',
          description:
            'Manage hundreds of radio units, Android handhelds, and personnel across multiple companies and teams from one interface instead of scattered vendor tools.',
        },
      ],
    },
    {
      title: 'Coca-Cola Prize Draw Web App',
      description:
        'A prize draw web app for a Coca-Cola campaign in Lithuania. Buyers register a purchase receipt with a photo; the campaign team reviews entries on a private admin page and exports them.',
      technologies: 'React, TypeScript, Vite, Firebase Auth, Firestore, Firebase Storage, GitHub Actions',
      github: 'https://github.com/kambalas/cocacola-lottery',
      link: 'https://kambalas.github.io/cocacola-lottery/',
      image: 'projects/cocacola.webp',
      slug: 'cocacola-lottery',
      updated: '2026-12-23',
      metaTitle: "Coca-Cola prize draw web app in React and Firebase",
      metaDescription: "A prize draw web app for a Coca-Cola campaign in Lithuania: receipt upload, entry validation, submission limits and an admin page with CSV export.",
      summary: "Receipt upload, entry checks and an admin page for a prize draw.",
      imageAlt: "Coca-Cola prize draw entry form next to the campaign prizes",
      related: ["whatsapp-chatbot", "business-website", "bonder"],
      linkLabel: "Open the campaign page",
      details:
        'I built this prize draw app as a freelance project for a Coca-Cola campaign in Lithuania. A buyer fills in a short form in Lithuanian, adds the receipt number and a photo of the receipt, and accepts the rules. Entries are stored in Firestore and receipt photos in Firebase Storage, with access rules that let people add an entry but never read or change anyone else’s. The campaign has ended, so the live page now shows that registration is closed.',
      features: [
        "Entry form with checks on every field and clear error messages in Lithuanian",
        "Receipt photo upload, limited to PNG and JPG files up to 10 MB",
        "Database rules that limit how many entries one phone number can send and how quickly",
        "Private admin page with a list of entries, receipt photos and CSV export",
        "Rules, instructions and winners sections for the campaign page",
        "Automatic build and deployment with GitHub Actions",
      ],
      useCases: [
        {
          title: "Buyers",
          description: "Register a receipt from a phone in one short form.",
        },
        {
          title: "Campaign team",
          description: "Check entries and receipt photos in one place and export the list.",
        },
        {
          title: "Similar campaigns",
          description: "The same build fits any prize draw where a purchase has to be proved with a receipt.",
        },
      ],
    },

    {
      title: 'WhatsApp AI Sales Chatbot',
      description:
        'An intelligent WhatsApp sales assistant built for CIMES, an Argentinian logistics franchise. Cimi greets customers, offers products and takes them through the order at any hour. It runs on GPT-4o, with n8n handling the workflow.',
      technologies: 'n8n, GPT, WhatsApp Business API, OpenAI',
      github: '',
      link: '',
      image: 'projects/chatbot.webp',
      slug: 'whatsapp-chatbot',
      service: 'freelance-ai-chatbot-developer',
      updated: '2026-12-23',
      metaTitle: "WhatsApp AI sales chatbot with GPT-4o and n8n",
      metaDescription: "A Spanish-speaking WhatsApp assistant for a logistics franchise in Argentina. It recognises new and returning customers, shows products and takes orders.",
      summary: "Spanish-speaking WhatsApp sales assistant built with GPT-4o and n8n.",
      imageAlt: "WhatsApp conversation with the AI sales assistant",
      related: ["chatbot-widget", "bonder", "trimata"],
      details:
        'Cimi is an AI-powered sales assistant deployed on WhatsApp for CIMES, a logistics franchise in Argentina. It greets customers, identifies whether they are new or returning, presents relevant product options with pricing, and guides them through to purchase, all in Spanish. GPT-4o handles the conversation and n8n runs the workflow behind it, including order processing and CRM updates.',
      features: [
        "Sales conversations in Spanish inside WhatsApp, where the customers already write",
        "GPT-4o for understanding free-text messages",
        "Separate flows for new and returning customers",
        "Product options shown with prices during the conversation",
        "Answers at any hour of the day",
        "n8n workflows for order processing and CRM updates",
      ],
      useCases: [
        {
          title: "First contact",
          description: "Greets the customer, asks for a name and finds out whether they have bought before.",
        },
        {
          title: "Sales",
          description: "Shows the options with prices and guides the customer to an order.",
        },
        {
          title: "Franchises",
          description: "One assistant can serve several locations with the same product information.",
        },
      ],
    },

    {
      title: 'Bilingual Business Website',
      description:
        'A static business website in English and Lithuanian, built with Hugo and Tailwind CSS. It has a dark mode and deploys itself on every change. The public version is a demo.',
      technologies: 'Hugo, Tailwind CSS, JavaScript, GitHub Actions',
      github: 'https://github.com/kambalas/test-actions',
      link: 'https://kambalas.github.io/test-actions/en/',
      image: 'projects/business-website.webp',
      slug: 'business-website',
      updated: '2026-12-23',
      metaTitle: "Bilingual business website built with Hugo",
      metaDescription: "A static business website in English and Lithuanian, built with Hugo and Tailwind CSS, with dark mode and automatic deployment through GitHub Actions.",
      summary: "Static English and Lithuanian company site with dark mode.",
      imageAlt: "Homepage of the bilingual Hugo business website in dark mode",
      related: ["cocacola-lottery", "bonder", "trimata"],
      linkLabel: "Live demo",
      details:
        'A company website for a software business, generated as static files with Hugo from a Tailwind CSS starter. Every page exists in English and Lithuanian, with its own address and language tags for search engines. The content lives in plain Markdown files, so a text change is a small edit that GitHub Actions builds and publishes. The public version is a demo.',
      features: [
        "English and Lithuanian versions of every page, linked with hreflang tags",
        "Dark mode switch",
        "Home, about, projects, contact and privacy pages",
        "Content in Markdown files, separate from the design",
        "Page descriptions and Open Graph tags for search results and link previews",
        "Automatic build and deployment with GitHub Actions",
      ],
      useCases: [
        {
          title: "Small companies",
          description: "A clear company site that needs no server or database to run.",
        },
        {
          title: "Two or more languages",
          description: "The same structure in each language, with the right version shown in search.",
        },
      ],
    },
  ],

  // ============ EDUCATION ============
  education: [
    {
      school: 'Vilnius University',
      degree: 'Bachelor of Software Engineering',
      duration: '2021 - 2025',
      image: 'vu.webp',
    },
    {
      school: 'University of Milan',
      degree: 'Master of Software Engineering (Student exchange)',
      duration: '2023 - 2024',
      image: 'unimi.webp',
    },
  ],

  // ============ EXPERIENCE ============
  experience: [
    {
      position: '3D & Full-Stack Engineer',
      company: 'Trimata',
      url: 'https://www.trimata.lt/',
      duration: 'Nov 2026 – Present',
      image: 'trimata.webp',
      descriptions: [
        'Build Trimata (Vilnius): interactive 3D product configurators, 3D product views with AR, and 3D visualisation for manufacturers and e-shops.',
        'Built live Three.js configurators for kitchens, saunas, doors, roofing and decks, embeddable on client sites with one line of code.',
        'Run sales, pricing, pilots with first clients, and the site with 100+ programmatic SEO pages.',
      ],
    },
    {
      position: 'Full-Stack Engineer',
      company: 'Bonder',
      url: 'https://bonder.lt/',
      duration: 'Aug 2026 – Oct 2026',
      startDate: '2026-08',
      endDate: '2026-10',
      image: 'bonder.webp',
      descriptions: [
        'Designed, built and launched an events platform for Vilnius and its native iOS app (live on the App Store since Oct 2026).',
        'Grew it to 12.7k unique visitors, 205 registered accounts and 1,068 events listed in three months, mostly through programmatic SEO.',
        'Built the event import pipeline (scrapers, LLM deduplication), analytics funnels and admin tooling.',
      ],
    },
    {
      position: 'Builder',
      company: 'Lost Astronaut',
      url: 'https://lostastronaut.space/',
      duration: 'Aug 2026 – Oct 2026',
      startDate: '2026-08',
      endDate: '2026-10',
      image: 'lostastronaut.webp',
      descriptions: [
        'Builder at Lost Astronaut, a venture investor and venture builder that develops startup concepts in-house and backs founders.',
        'Took venture concepts from idea to working, production-grade products.',
      ],
    },
    {
      position: 'Resident',
      company: 'Network School',
      url: 'https://ns.com/',
      duration: 'May 2026 – Jul 2026',
      startDate: '2026-05',
      endDate: '2026-07',
      image: 'networkschool.webp',
      descriptions: [
        'Spent two months at Network School, the startup society for builders and techno-optimists founded by Balaji Srinivasan.',
        'Lived and built alongside founders and engineers from around the world while shipping my own products.',
      ],
    },
    {
      position: 'Full Stack AI Engineer',
      company: 'Starkodas',
      duration: 'Apr 2026 – Present',
      image: 'starkodas.webp',
      descriptions: [
        'Built multi-tenant AI chatbot SaaS with an embeddable, knowledge-base-trained widget.',
        'RAG pipeline (crawl, chunk, embed, vector search via Firestore KNN) with confidence-based human handoff.',
        'Multi-LLM orchestration (OpenAI / Gemini / Anthropic), per-tenant isolation, API keys and model assignment.',
      ],
    },
    {
      position: 'Full Stack Software Engineer',
      company: 'Nordics Software',
      duration: 'Dec 2025 – Present',
      image: 'nordics.webp',
      descriptions: [
        'Building backend services in Go with clean architecture and REST APIs.',
        'Developing modern frontend applications using React and TypeScript.',
        'Designing and implementing full-stack features end-to-end, from database to UI.',
      ],
    },
    {
      position: 'Software Engineer',
      company: 'Danske Bank',
      duration: 'Nov 2024 – Dec 2025',
      image: 'danske.webp',
      descriptions: [
        'C#/.NET development with microservices.',
        'Worked with RabbitMQ, Apache Kafka, Terraform, Kubernetes, and CICD pipelines.',
        'Implemented integration testing using Testcontainers.',
      ],
    },
    {
      position: 'Freelance Full-Stack Developer',
      company: 'Freelance',
      duration: '2021 – Present',
      image: 'freelance.webp',
      descriptions: [
        'Delivered full-stack web solutions for clients including Coca-Cola Lithuania, Nordics Software, and several smaller businesses.',
        'Developed and maintained web applications, company websites, and internal systems using Java, C#, Go, and React.',
        'Built an HR system to streamline employee management processes.',
        'Developed a Coca-Cola lottery platform in Lithuania, ensuring scalability and reliability.',
        'Collaborated directly with clients to gather requirements, propose solutions, and deliver production-ready applications.',
      ],
    },

    {
      position: 'Software Engineer Intern',
      company: 'Swedbank',
      duration: 'Mar 2023 – June 2023 (3 Months)',
      image: 'swed.webp',
      descriptions: [
        'Developed an admin panel for managing car loan applications.',
        'Worked in a Scrum team using Java, Angular, TypeScript, and Agile methodologies.',
      ],
    },
    {
      position: 'Site Reliability Engineer Intern',
      company: 'Ruptela',
      duration: 'Dec 2022 – Mar 2023 (3 Months)',
      image: 'ruptela.webp',
      descriptions: [
        'Monitored system performance and reliability metrics using Prometheus and Grafana.',
        'Created and maintained CI/CD pipelines.',
      ],
    },
  ],

  // ============ CERTIFICATES ============
  certificates: [],

  // ============ BRANDS / LOGO STRIP ============
  brands: [
    'Java',
    'C#',
    'Go',
    'Python',
    'TypeScript',
    'JavaScript',
    'React',
    'Angular',
    'Spring',
    '.NET',
    'NodeJS',
    'PostgreSQL',
    'MongoDB',
    'MySQL',
    'Docker',
    'Kubernetes',
    'AWS',
    'Azure',
  ],

  // ============ METRICS ============
  metrics: [
    {
      value: '20+',
      label: 'Projects Completed',
      description: 'Production-grade apps shipped to clients.',
    },
    {
      value: '5+',
      label: 'Years of Experience',
      description: 'Building robust software and AI solutions for 5+ years',
    },
    {
      value: '15+',
      label: 'Clients',
      description: 'From startups to enterprise clients like Coca-Cola',
    },
  ],

  // ============ CONTACT ============
  contact: {
    calendly: 'https://calendly.com/motiejunasugnius/discovery-call',
    title: "Let's Get in Touch",
    description:
      'Feel free to reach out to me via email at motiejunasugnius@gmail.com or connect with me on LinkedIn. Open to collaboration, software engineering opportunities, and innovative projects.',
  },
};

export default info;
