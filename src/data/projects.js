export const projects = [
  // ========== FEATURED FULL STACK ==========
  {
    id: 15,
    title: 'TicketForge',
    category: 'fullstack',
    description: 'Production-ready event ticketing & offline QR check-in platform. Prevents overselling with Postgres FOR UPDATE row locks, 10-minute hold expirations, idempotent Razorpay webhooks, Redis/BullMQ queues, and an IndexedDB offline gate scanner with HMAC-signed passes.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Razorpay'],
    status: 'live',
    thumbnail: '/projects/ticketforge/tf_1.png',
    thumbnails: [
      '/projects/ticketforge/tf_1.png',
      '/projects/ticketforge/tf_2.png',
      '/projects/ticketforge/tf_3.png',
      '/projects/ticketforge/tf_4.png',
    ],
    architecture: [
      'Checkout & 10m Hold',
      'Postgres FOR UPDATE Lock',
      'Idempotent Razorpay Webhook',
      'BullMQ Email + Offline Gate',
    ],
    challenges: [
      'Prevented concurrent ticket overselling using PostgreSQL SELECT ... FOR UPDATE row locks inside atomic Prisma transactions.',
      'Built idempotent Razorpay webhook & payment verification with amount validation, late-payment conflict flagging, and 10-minute BullMQ hold expiry.',
      'Engineered an offline-first IndexedDB gate scanner with HMAC-SHA256 signed QR tokens, batched sync, and duplicate/conflict resolution.',
    ],
    decisions: [
      {
        title: 'Pessimistic Row Locks (FOR UPDATE) vs. Optimistic Retries',
        detail: 'Chose PostgreSQL row-level locks inside atomic Prisma transactions so concurrent last-ticket checkouts serialize cleanly without retry errors during drops.',
      },
      {
        title: 'Fixed 1,500+ N+1 Queries on Offline Gate Sync',
        detail: 'Replaced per-scan DB queries in /api/gate/sync with a single upfront findMany + Map lookup, reducing 500-scan syncs from ~1,500 roundtrips to 1 batch.',
      },
      {
        title: 'Network-First Service Worker + Redis Cost Tuning',
        detail: 'Switched HTML navigations in sw.js to network-first to prevent stale JS hash white-screens, and tuned BullMQ drainDelay/stalledInterval with a 2m DB sweep.',
      },
    ],
    links: {
      live: 'https://ticketforge-07.vercel.app',
      github: 'https://github.com/Raushankumar0720/ticketforge',
      youtube: null,
    },
  },
  {
    id: 12,
    title: 'BYND',
    category: 'fullstack',
    description: 'No-code bidirectional sync engine that eliminates manual data entry. BYND connects Excel, CRM & invoices in real-time with AI-powered field mapping, conflict resolution, and automatic global tax compliance — saving global SMBs 16+ hours/week.',
    techStack: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB', 'Mongoose', 'Axios', 'Vite', 'REST API'],
    status: 'live',
    thumbnail: '/projects/bynd/bynd_1.png',
    thumbnails: [
      '/projects/bynd/bynd_1.png',
      '/projects/bynd/bynd_2.png',
      '/projects/bynd/bynd_3.png',
      '/projects/bynd/bynd_4.png',
    ],
    architecture: [
      'Excel / CRM / Invoices',
      'AI Field Mapping',
      'Conflict Resolution',
      'Bidirectional Sync + Tax',
    ],
    challenges: [
      'Designed bidirectional sync pipelines across spreadsheets, CRM records, and invoice schemas with deterministic conflict resolution.',
      'Built AI-assisted field mapping and automated tax compliance rules to eliminate repetitive manual data entry.',
      'Structured modular REST APIs with Redux Toolkit state management for responsive real-time sync previews.',
    ],
    decisions: [
      {
        title: 'Deterministic Conflict Resolution vs. Silent Overwrites',
        detail: 'Tracked field-level sync conflicts explicitly across Excel, CRM, and invoices instead of last-write-wins so financial records stay auditable.',
      },
      {
        title: 'Schema-Validated AI Field Mapping',
        detail: 'Paired AI-suggested column mappings with strict schema validation rules to keep bidirectional syncs predictable across diverse SMB formats.',
      },
    ],
    links: {
      live: 'https://bynd-omega.vercel.app',
      github: 'https://github.com/Raushankumar0720/bynd.git',
      youtube: 'https://youtu.be/xutn4mjh1ys',
      postman: 'https://documenter.getpostman.com/view/50841514/2sBXqMGyrZ',
    },
  },
  {
    id: 16,
    title: 'Digital Twin Autopilot',
    category: 'fullstack',
    description: '2nd Place at CodingGita HackSprint (30-hr hackathon). AI-powered cross-platform autopilot that learns user tone across Telegram & WhatsApp, recalls context via RAG, and provides a live web dashboard with an instant Kill Switch.',
    techStack: ['React', 'Node.js', 'Python', 'Telegram API', 'WhatsApp API'],
    status: 'live',
    thumbnail: '/hackathons/hacksprint/hacksprint_2.png',
    challenges: [
      'Built unified webhook listeners for Telegram and WhatsApp with per-contact tone adaptation and RAG conversation memory.',
      'Implemented a real-time web control panel with an instant global Kill Switch for privacy and manual override.',
    ],
    links: {
      live: null,
      github: 'https://github.com/Raushankumar0720/digital-twin-autopilot.git',
      youtube: 'https://res.cloudinary.com/dztrqgnkx/video/upload/v1786873147/WhatsApp_Video_2026-07-10_at_8.49.19_PM_1_un3epl.mp4',
    },
  },
  {
    id: 17,
    title: 'MediTrack',
    category: 'fullstack',
    description: '2nd Place (Best Innovation) at HackIndia Ahmedabad (36-hr hackathon). AI-powered hospital medical inventory system that forecasts stock shortages from historical usage and automates reorder alerts.',
    techStack: ['React', 'Node.js', 'MongoDB', 'TensorFlow.js', 'Chart.js'],
    status: 'live',
    thumbnail: '/projects/ticketforge/tf_1.png',
    thumbnails: [
      '/projects/ticketforge/tf_1.png',
      '/projects/ticketforge/tf_2.png',
      '/projects/ticketforge/tf_3.png',
      '/projects/ticketforge/tf_4.png',
    ],
    architecture: [
      'Checkout & 10m Hold',
      'Postgres FOR UPDATE Lock',
      'Idempotent Razorpay Webhook',
      'BullMQ Email + Offline Gate',
    ],
    challenges: [
      'Trained client/server shortage forecasting with TensorFlow.js over historical hospital consumption data.',
      'Built interactive inventory analytics and automated low-stock reorder alerts in 36 hours.',
    ],
    links: {
      live: null,
      github: null,
      youtube: null,
    },
  },
  {
    id: 18,
    title: 'UI Intelligence Engine',
    category: 'fullstack',
    description: 'Analytical design ledger and AI component quality simulator that scores UI components on Performance, Accessibility (a11y), and SEO with export-ready code.',
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Vite'],
    status: 'live',
    thumbnail: null,
    challenges: [
      'Built real-time component auditing rules across Performance, Accessibility (a11y), and SEO benchmarks.',
      'Designed an interactive playground with instant visual feedback and clean exportable component code.',
    ],
    links: {
      live: 'https://ui-intelligence-engine-nu.vercel.app/',
      github: 'https://github.com/Raushankumar0720/UI-Intelligence-Engine',
      youtube: null,
    },
  },

  // ========== UI CLONES (6) ==========
  {
    id: 1,
    title: 'Ethena UI Clone',
    category: 'ui-clone',
    description: 'High-fidelity recreation of Ethena\'s sophisticated DeFi dashboard. Features real-time synthetic dollar analytics, yield charts, and minimalist industrial design.',
    techStack: ['HTML5', 'CSS3'],
    status: 'live',
    thumbnail: '/ethena_ui_clone_1_1776006662065.png',
    thumbnailHover: '/ethena_ui_clone_2_1776006686945.png',
    links: {
      live: 'https://ethenaclone-by-raushankumar.netlify.app/',
      github: null,
      youtube: 'https://youtu.be/DqeaifbGOuk',
    },
  },
  {
    id: 2,
    title: 'Bevel UI Clone',
    category: 'ui-clone',
    description: 'Premium e-commerce landing page for Bevel grooming products. Clean, earth-toned design with focused product showcases and elegant typography.',
    techStack: ['HTML5', 'CSS3'],
    status: 'live',
    thumbnail: '/bevel_ui_clone_1_1776007238495_1776007259604.png',
    thumbnailHover: '/bevel_ui_clone_2_1776007267123_1776007288016.png',
    links: {
      live: 'https://shave-clone-by-raushankumar.netlify.app/',
      github: null,
      youtube: 'https://youtu.be/BD47qUWGgIY',
    },
  },
  {
    id: 3,
    title: 'LiveCoinWatch Clone',
    category: 'ui-clone',
    description: 'Real-time cryptocurrency tracking platform. Multi-coin rankings, interactive candlestick charts, and market overview dashboards with live updates.',
    techStack: ['HTML5', 'CSS3'],
    status: 'live',
    thumbnail: '/livecoin_ui_clone_1_1776007294567_1776007318202.png',
    thumbnailHover: '/livecoin_ui_clone_2_1776007325432_1776007345331.png',
    links: {
      live: 'https://livecoinwatch-clone-by-raushankumar.netlify.app/',
      github: null,
      youtube: 'https://youtu.be/OcSvDbHuSr0',
    },
  },
  {
    id: 4,
    title: 'Kiwi-Kisan UI Clone',
    category: 'ui-clone',
    description: 'Modern agricultural marketplace platform. Fresh, organic UI with product categories for fruits and vegetables, designed for trust and accessibility.',
    techStack: ['HTML5', 'CSS3'],
    status: 'live',
    thumbnail: '/kiwi_kisan_ui_clone_1_1776010000001_1776010610766.png',
    thumbnailHover: '/kiwi_kisan_ui_clone_2_1776010000003_1776010651140.png',
    links: {
      live: null,
      github: null,
      youtube: 'https://youtu.be/0aGW0kzUqh0',
    },
  },
  {
    id: 5,
    title: 'Keychron UI Clone',
    category: 'ui-clone',
    description: 'Sleek mechanical keyboard e-commerce store. High-end product photography, technical spec breakdowns, and intuitive selection filters.',
    techStack: ['HTML5', 'CSS3'],
    status: 'live',
    thumbnail: '/keychron_ui_clone_1_1776010000004_1776010685692.png',
    thumbnailHover: '/keychron_ui_clone_2_1776010000006_1776010820077.png',
    links: {
      live: 'https://keychron-clone-by-raushankumar.netlify.app/',
      github: null,
      youtube: null,
    },
  },
  {
    id: 6,
    title: 'Kore.ai UI Clone',
    category: 'ui-clone',
    description: 'Enterprise-grade conversational AI platform landing page. Sophisticated SaaS layout with dashboard previews and interactive AI flow visualizations.',
    techStack: ['HTML5', 'CSS3'],
    status: 'live',
    thumbnail: '/kore_ai_ui_clone_1_1776010000007_1776010838866.png',
    thumbnailHover: '/kore_ai_ui_clone_2_1776010000008_1776010859488.png',
    links: {
      live: 'https://koreai-clone-by-raushankumar.netlify.app/',
      github: null,
      youtube: null,
    },
  },

];

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'ui-clone', label: 'UI Clones' },
];

export const statusConfig = {
  live: { label: 'Live', color: 'var(--status-live)', icon: '🟢' },
  'in-progress': { label: 'In Progress', color: 'var(--status-progress)', icon: '🟡' },
  planned: { label: 'Planned', color: 'var(--status-planned)', icon: '🔵' },
};
