import { Service, Project, Testimonial, Profile, TechServiceProvider } from './types';

export const services: Service[] = [
  {
    id: 'saas-development',
    title: 'Custom SaaS & Web Applications',
    shortDescription: 'Tailor-made, high-performance web platforms built with modern full-stack tech, robust databases, and cloud scalability.',
    fullDescription: 'We build end-to-end software applications tailored to your exact business specifications. From secure database schemas and fast server architectures to highly interactive, elegant user interfaces, we ensure your product is ready to capture market share from day one.',
    iconName: 'LayoutDashboard',
    basePrice: 5000,
    deliveryDays: 30,
    tags: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Cloud Run'],
    features: [
      'Custom full-stack architecture',
      'Fully responsive & accessible mobile-first designs',
      'Secure user authentication & role management',
      'Database integration with optimized query flows',
      'Comprehensive testing & production deployment'
    ]
  },
  {
    id: 'ecommerce-solutions',
    title: 'High-End E-Commerce & Retail Engines',
    shortDescription: 'Bespoke online storefronts engineered with elegant editorial designs, rich product showcases, and friction-free checkouts.',
    fullDescription: 'Transform your retail experience with a bespoke e-commerce platform. We move beyond template designs to create immersive digital boutiques that highlight your brand, optimize search engine visibility, and maximize conversion rates with lightning-fast performance.',
    iconName: 'ShoppingBag',
    basePrice: 7500,
    deliveryDays: 45,
    tags: ['Next.js', 'Stripe', 'Drizzle ORM', 'Headless CMS', 'SEO Architecture'],
    features: [
      'Tailor-made design matching luxury editorial aesthetics',
      'Seamless checkout flow via Stripe, Apple Pay & Google Pay',
      'Advanced stock management & back-office inventory dashboards',
      'Optimal Core Web Vitals for high SEO ranking',
      'Integrated product search and dynamic filter systems'
    ]
  },
  {
    id: 'ai-integration',
    title: 'AI & Large Language Model Integrations',
    shortDescription: 'Smart, server-side integrations of Gemini and generative models to automate core workflows, power search, or drive interactive UI.',
    fullDescription: 'Empower your existing products with cutting-edge artificial intelligence. We integrate server-safe generative API nodes that execute content generation, automated customer service routers, predictive analytics, or smart natural-language search systems directly into your architecture.',
    iconName: 'Sparkles',
    basePrice: 4000,
    deliveryDays: 21,
    tags: ['Gemini API', 'Vector Databases', 'Function Calling', 'Workflow Automation'],
    features: [
      'Server-side Gemini API pipeline architectures',
      'Smart context retrieval & semantic search capabilities',
      'Dynamic automated report and content generation',
      'High-reliability rate-limiting and cost-tracking guards',
      'Seamless integration with your proprietary data silos'
    ]
  },
  {
    id: 'technical-consulting',
    title: 'Architecture Review & Performance Tuning',
    shortDescription: 'Comprehensive systems auditing to untangle legacy databases, resolve rendering bottlenecks, and scale your tech stack.',
    fullDescription: 'Struggling with slow loading screens, unorganized codebases, or database deadlocks? Our deep architectural analysis targets performance leakages, refactors brittle code, and equips your team with clean, standard structures that stand up to load spikes.',
    iconName: 'Wrench',
    basePrice: 2500,
    deliveryDays: 10,
    tags: ['Code Auditing', 'Database Optimization', 'Vite/Webpack Tuning', 'CI/CD Pipelines'],
    features: [
      'Detailed visual bottlenecks & load time audit report',
      'Database query refactoring and index optimizations',
      'Modern build-tool migrations (e.g., legacy to Vite/TypeScript)',
      'Infrastructure cost analysis and optimization',
      'Comprehensive security vulnerability scanning'
    ]
  }
];

export const projects: Project[] = [
  {
    id: 'devflow',
    title: 'DevFlow Analytics',
    tagline: 'SaaS monitoring engine for modern developer teams',
    description: 'A powerful real-time developer metrics platform built to monitor workflow velocity, container status, and service reliability.',
    longDescription: 'DevFlow Analytics addresses the critical blindspots in fast-moving engineering environments. It streams performance metrics directly from orchestrators, providing dev leaders with accurate visual feedback on container life cycles, queue processing speeds, and infrastructure overhead. Built to emphasize dense visual information with pristine grid alignments.',
    imagePath: '/src/assets/images/project_devflow_1782525944878.jpg',
    category: 'saas',
    techStack: ['React', 'D3.js', 'Express.js', 'Tailwind CSS', 'WebSockets'],
    metrics: [
      { label: 'Latency Reduction', value: '38%' },
      { label: 'Active Deployments Tracked', value: '1.2M+' },
      { label: 'Uptime Reliability', value: '99.99%' }
    ],
    timeline: '3 Months (Q1 2026)',
    role: 'Lead Architect & Solo Full-Stack Engineer'
  },
  {
    id: 'apex-editorial',
    title: 'Apex Editorial Store',
    tagline: 'High-end modular e-commerce for editorial fashion and goods',
    description: 'An immersive digital boutique centered around responsive media layouts, elegant typographic hierarchy, and instant state updates.',
    longDescription: 'Apex Editorial redefines modern shopping experiences. Instead of relying on rigid grid lists, it integrates an editorial storytelling system where items are showcased in curated visual spreads. Leveraging advanced server rendering and a completely customized shopping cart state, pages load instantly, ensuring the absolute lowest abandonment rates.',
    imagePath: '/src/assets/images/project_apex_1782525959258.jpg',
    category: 'ecommerce',
    techStack: ['Next.js', 'Stripe API', 'Framer Motion', 'Tailwind CSS', 'Drizzle ORM'],
    metrics: [
      { label: 'Conversion Lift', value: '+4.2%' },
      { label: 'Average Page Load', value: '180ms' },
      { label: 'Monthly Active Buyers', value: '45,000+' }
    ],
    timeline: '2 Months (Q4 2025)',
    role: 'Lead Developer & Interaction Designer'
  },
  {
    id: 'learnsphere',
    title: 'LearnSphere LMS',
    tagline: 'Interactive education platform with adaptive learning maps',
    description: 'An advanced learning management console incorporating dynamic progress tracks, interactive workspaces, and real-time student feedback.',
    longDescription: 'LearnSphere was designed to break the passive structure of online courses. It offers a fully active dashboard where students complete integrated coding playgrounds and visual mock-ups, while the backend continuously computes individual mastery maps. Built with a rich dark/light UI, elegant micro-animations, and high usability scores.',
    imagePath: '/src/assets/images/project_learnsphere_1782525972532.jpg',
    category: 'lms',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Recharts'],
    metrics: [
      { label: 'Course Completion Rate', value: '84%' },
      { label: 'Active Students', value: '12,500+' },
      { label: 'Engagement Growth', value: '150%' }
    ],
    timeline: '4 Months (Mid 2025)',
    role: 'Principal Developer & UI Engineer'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    clientName: 'Sarah Jenkins',
    role: 'Founder & CEO',
    companyName: 'Lumina Cosmetics',
    reviewText: 'Working with PrDevCore Tech was an absolute revelation. Prince not only delivered an online retail boutique that perfectly captured our luxury editorial aesthetic, but the checkout speeds and smooth animations have directly improved our customer conversion rates by over 4%. Highly professional, highly collaborative.',
    rating: 5,
    projectType: 'E-Commerce Platform',
    verified: true,
    date: 'May 2026'
  },
  {
    id: 't2',
    clientName: 'Marcus Vance',
    role: 'VP of Engineering',
    companyName: 'ScribeFlow SaaS',
    reviewText: 'We brought Prince in to untangle our legacy dashboard architecture which was suffering from major rendering lags. His audit was rigorous, and his execution was pristine. He restructured our core state managers, migrated us to Vite/TypeScript, and shaved off 2 seconds from our page load. The code is clean and perfectly commented.',
    rating: 5,
    projectType: 'Architecture Audit & React Refactoring',
    verified: true,
    date: 'March 2026'
  },
  {
    id: 't3',
    clientName: 'Elena Rostova',
    role: 'Product Director',
    companyName: 'EduSphere Learning',
    reviewText: 'The LearnSphere LMS platform that Prince designed and implemented single-handedly is incredible. His attention to detail in UX transitions, responsive card components, and robust database architectures made the rollout stress-free. Our students actively praise how gorgeous and natural the application feels.',
    rating: 5,
    projectType: 'LMS Platform Development',
    verified: true,
    date: 'November 2025'
  }
];

export const founderProfile: Profile = {
  name: 'Prince Obieze',
  title: 'Principal Software Architect & Founder',
  avatarUrl: '/src/assets/images/prince_headshot_new_1782526650273.png',
  bioIntro: 'I craft custom digital solutions that marry architectural precision with high-fidelity, polished visual designs.',
  fullBio: 'I am a seasoned full-stack engineer, designer, and the sole architect driving PrDevCore Tech. With over 8 years of experience building high-performance web systems, I help companies turn complex technical ideas into elegant, conversion-focused software applications. Before launching PrDevCore Tech, I spent years refining my skills across product startups and technical agencies, specializing in reactive frontend architectures, fast Node.js backends, and cloud orchestration.',
  philosophy: 'My engineering approach is centered around craftsmanship. I believe standard designs and slow, template-based structures kill user retention. Every line of code I write is optimized for performance, and every layout is curated with high-contrast, intentional typography to command visual authority.',
  experienceYears: 8,
  completedProjects: 42,
  clientSatisfaction: '100%',
  skills: [
    {
      category: 'Frontend Craftsmanship',
      list: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'D3.js Data Visualizations']
    },
    {
      category: 'Server & Database Engineering',
      list: ['Node.js', 'Express', 'PostgreSQL', 'Drizzle ORM', 'Redis', 'RESTful & GraphQL API Design']
    },
    {
      category: 'Cloud & Infrastructure',
      list: ['Docker / Containers', 'Google Cloud Platform (Cloud Run, SQL)', 'CI/CD Pipelines', 'Vercel / AWS']
    }
  ],
  socials: {
    github: 'https://github.com/princeobieze',
    linkedin: 'https://linkedin.com/in/princeobieze',
    twitter: 'https://twitter.com/princeobieze',
    email: 'princeobieze91@gmail.com'
  }
};

export const techServiceProvider: TechServiceProvider = {
  title: 'Infrastructure & Cloud Operations',
  tagline: 'Enterprise-grade hosting, monitoring, and managed infrastructure for mission-critical applications',
  description: 'As a full-spectrum technology service provider, PrDevCore Tech owns the complete lifecycle of your digital products. From architecture and development to deployment, infrastructure management, and 24/7 monitoring — we deliver end-to-end operational excellence with guaranteed uptime SLAs.',
  plans: [
    {
      id: 'startup-launch',
      name: 'Startup Launch',
      subtitle: 'Ideal for MVPs and early-stage products',
      price: 149,
      priceLabel: '/month',
      description: 'Essential infrastructure for getting your MVP off the ground with professional deployment and basic monitoring.',
      iconName: 'Rocket',
      popular: false,
      features: [
        'Cloud server setup (GCP / AWS / Vercel)',
        'CI/CD pipeline configuration (GitHub Actions)',
        'SSL certificate provisioning & renewal',
        'Basic uptime monitoring (99.9% SLA)',
        'Weekly automated backups',
        'Single deployment environment (staging)',
        'Email-based support (48hr response)'
      ],
      color: '#6366f1'
    },
    {
      id: 'growth-scale',
      name: 'Growth Scale',
      subtitle: 'For scaling products with traffic demands',
      price: 399,
      priceLabel: '/month',
      description: 'Full managed infrastructure with advanced monitoring, auto-scaling, and priority support for growing applications.',
      iconName: 'TrendingUp',
      popular: true,
      features: [
        'All Startup Launch features included',
        'Multi-environment setup (dev/staging/prod)',
        'Auto-scaling & load balancer configuration',
        'Advanced APM & error tracking (Sentry/Datadog)',
        'Database performance monitoring & optimization',
        'CDN integration & global edge caching',
        'Security vulnerability scanning & patching',
        'Priority support (12hr response)',
        'Monthly performance reports'
      ],
      color: '#E63946',
      highlightedFeature: 'Most popular choice for growing teams'
    },
    {
      id: 'enterprise-dedicated',
      name: 'Enterprise Dedicated',
      subtitle: 'For high-traffic production systems',
      price: 999,
      priceLabel: '/month',
      description: 'White-glove infrastructure management with dedicated resources, 24/7 monitoring, and enterprise compliance.',
      iconName: 'Shield',
      popular: false,
      features: [
        'All Growth Scale features included',
        'Dedicated cloud infrastructure engineer',
        '24/7 real-time monitoring & incident response',
        'Custom SLA guarantees (99.99% uptime)',
        'Disaster recovery & multi-region replication',
        'DDoS protection & Web Application Firewall',
        'SOC 2 / HIPAA compliance readiness',
        'Custom dashboard & analytics pipeline',
        'Monthly architecture review & optimization',
        'Instant support (15min response)',
        'Dedicated Slack channel'
      ],
      color: '#f59e0b'
    },
    {
      id: 'one-time-audit',
      name: 'One-Time Infrastructure Audit',
      subtitle: 'Single engagement for existing platforms',
      price: 1500,
      priceLabel: 'one-time',
      description: 'A comprehensive deep-dive audit of your existing infrastructure with actionable recommendations and implementation roadmap.',
      iconName: 'Search',
      popular: false,
      features: [
        'Full infrastructure architecture review',
        'Security posture assessment & penetration testing',
        'Performance benchmarking & bottleneck analysis',
        'Cost optimization recommendations',
        'Detailed audit report with roadmap',
        '1-hour strategy call with lead architect',
        'Priority implementation estimation'
      ],
      color: '#10b981'
    }
  ]
};
