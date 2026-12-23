// Service pages: one per kind of work people hire for, each backed by projects
// on this site. Only state what the linked projects or live demos show.
const services = [
  {
    slug: 'freelance-threejs-developer',
    name: 'Three.js and 3D product configurator development',
    metaTitle: 'Freelance Three.js Developer for 3D Product Configurators',
    metaDescription:
      'Freelance Three.js developer in Vilnius. I build 3D product configurators with live sizes, prices and quote requests, embedded on your own site. Try live demos.',
    title: 'Freelance Three.js developer for 3D product configurators',
    intro:
      'Freelance Three.js developer based in Vilnius, working with companies anywhere. I build product configurators that run in the browser: the buyer changes size, colour and options, sees the price, and sends you a complete request.',
    image: 'projects/trimata.webp',
    imageAlt: 'Kitchen configurator in the browser with dimensions drawn on the 3D model',
    imageSize: { width: 1200, height: 800 },
    updated: '2026-12-23',
    scopeHeading: 'What I can build for you',
    scope: [
      {
        title: 'Product configurator',
        text: 'Sizes, materials, colours and add-ons on a 3D model, with real dimensions drawn on it and a price that follows every choice.',
      },
      {
        title: '3D product view with AR',
        text: 'A model people can turn, zoom and place in their own room from a phone, on a normal product page.',
      },
      {
        title: 'Quote request built in',
        text: 'The buyer sends the chosen options as a summary, so you receive a specification and not only a phone number.',
      },
      {
        title: '3D models for the web',
        text: 'I model products in Blender from photos and drawings and make the files small enough to load on a phone.',
      },
    ],
    demosHeading: 'Try working configurators',
    demosIntro: 'I built these under my 3D product studio, Trimata. Open one and change the options.',
    demos: [
      { label: 'Kitchen configurator', url: 'https://trimata.dev/en/kitchen-configurator/' },
      { label: 'Sauna configurator', url: 'https://trimata.dev/en/sauna-configurator/' },
      { label: 'Pergola configurator', url: 'https://trimata.dev/en/pergola-configurator/' },
      { label: 'Invisible door configurator', url: 'https://trimata.dev/en/invisible-door-configurator/' },
      { label: 'All live examples', url: 'https://trimata.dev/en/price-calculator-and-3d-configurator-examples/' },
    ],
    projectsHeading: 'Trimata and other projects',
    projects: ['trimata', 'bonder', 'radio-network-console'],
    reviews: [],
    faqs: [
      {
        question: 'Can the configurator run on my existing website?',
        answer:
          'Yes. It is added with one line of code, so your site, shop system and design stay as they are.',
      },
      {
        question: 'Will 3D make my page slow?',
        answer:
          'The page shows an image first and loads the 3D only when the visitor starts it. I also measure how long the 3D takes to load for real visitors.',
      },
      {
        question: 'I do not have 3D models. Is that a problem?',
        answer:
          'No. Product photos, drawings with dimensions and a list of options are enough to start. CAD files help if you have them.',
      },
      {
        question: 'Can I see what buyers choose?',
        answer:
          'Yes. I can add analytics that show which options people pick, how long they stay and where they stop.',
      },
    ],
    ctaHeading: 'Have a product to show in 3D?',
    ctaText: 'Send me a link to the product and the options it comes in. I will tell you how I would build it.',
  },
  {
    slug: 'freelance-ai-chatbot-developer',
    name: 'AI chatbot development',
    metaTitle: 'Freelance AI Chatbot Developer: RAG, WhatsApp, Handoff',
    metaDescription:
      'Freelance AI chatbot developer in Vilnius. Website and WhatsApp bots that answer from your own content and hand over to a person. Two 5.0 Upwork reviews.',
    title: 'Freelance AI chatbot developer',
    intro:
      'Freelance AI chatbot developer based in Vilnius, working with companies anywhere. I build website and WhatsApp chatbots that answer from your own content, say so when they do not know, and pass the conversation to a person.',
    image: 'projects/widget.webp',
    imageAlt: 'AI chatbot widget next to its settings page',
    imageSize: { width: 1200, height: 676 },
    updated: '2026-12-23',
    scopeHeading: 'What I can build for you',
    scope: [
      {
        title: 'Website support chatbot',
        text: 'A chat widget that searches your pages and documents before it answers (RAG), so replies come from your content.',
      },
      {
        title: 'Handoff to a person',
        text: 'When the bot is not sure, or the customer asks, the conversation goes to your team. Outside working hours it asks for an email address.',
      },
      {
        title: 'WhatsApp sales assistant',
        text: 'A bot that greets customers, shows options with prices and takes them through the order, connected to your tools with n8n.',
      },
      {
        title: 'Plan before you build',
        text: 'If you are still deciding, I can write the development plan first: what to build, in which order, and what it takes.',
      },
    ],
    projectsHeading: 'Chatbots I have built',
    projects: ['chatbot-widget', 'whatsapp-chatbot'],
    reviews: [0, 1],
    faqs: [
      {
        question: 'How do you stop the chatbot from making things up?',
        answer:
          'The bot searches your content first and has to answer from what it finds. If the match is weak or the reply sounds unsure, it says it does not know and offers a person.',
      },
      {
        question: 'Which AI models do you use?',
        answer:
          'OpenAI, Gemini and Anthropic models. In my chatbot platform the model can be switched for each client without rebuilding the bot.',
      },
      {
        question: 'Can it work on WhatsApp and not only on a website?',
        answer:
          'Yes. I have built both: an embeddable website widget and a WhatsApp assistant that talks to customers in Spanish.',
      },
      {
        question: 'Is my content kept apart from other clients?',
        answer:
          'Yes. In the platform I built, every client has separate data, enforced by database security rules and not only by the app code.',
      },
    ],
    ctaHeading: 'Have questions your team answers every day?',
    ctaText: 'Send me a few of them. I will tell you whether a chatbot is the right tool and how I would build it.',
  },
];

export default services;
