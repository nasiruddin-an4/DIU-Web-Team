import React, { useEffect } from "react";
import Header from "../../components/ui/Header";
import ProjectHeader from "./components/ProjectHeader";
import TechnicalOverview from "./components/TechnicalOverview";
import TeamCollaboration from "./components/TeamCollaboration";
import ChallengesSolutions from "./components/ChallengesSolutions";
import ProjectResults from "./components/ProjectResults";
import RelatedProjects from "./components/RelatedProjects";

const ProjectDetail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Mock project data
  const project = {
    id: "ecommerce-platform",
    title: "Advanced E-commerce Platform",
    description:
      "A comprehensive e-commerce solution built with modern web technologies, featuring real-time inventory management, advanced analytics, and seamless payment integration. This platform serves over 10,000 daily active users with 99.9% uptime.",
    image: "https://images.unsplash.com/photo-1733232679107-9c9957c1affa",
    imageAlt:
      "Modern e-commerce platform dashboard showing analytics charts and product management interface on multiple screens",
    status: "Completed",
    category: "Web Application",
    duration: "8 months",
    teamSize: "6 developers",
    client: "TechMart Solutions",
    completion: "March 2024",
    liveUrl: "https://techmart-demo.com",
    githubUrl: "https://github.com/daffodil-team/ecommerce",

    architecture: [
      {
        name: "Frontend Layer",
        icon: "Monitor",
        description:
          "React 18 with TypeScript, Redux Toolkit for state management, and Tailwind CSS for styling",
      },
      {
        name: "Backend Services",
        icon: "Server",
        description:
          "Node.js with Express, microservices architecture, and RESTful API design",
      },
      {
        name: "Database Layer",
        icon: "Database",
        description:
          "PostgreSQL for transactional data, Redis for caching, and MongoDB for analytics",
      },
    ],

    architectureDescription: `The platform follows a microservices architecture pattern with clear separation of concerns. The frontend communicates with backend services through a well-defined API gateway that handles authentication, rate limiting, and request routing. Real-time features are powered by WebSocket connections for instant inventory updates and order notifications.`,

    technologies: {
      frontend: [
        { name: "React", version: "18.2.0" },
        { name: "TypeScript", version: "5.0.2" },
        { name: "Redux Toolkit", version: "1.9.5" },
        { name: "Tailwind CSS", version: "3.3.2" },
      ],

      backend: [
        { name: "Node.js", version: "18.16.0" },
        { name: "Express", version: "4.18.2" },
        { name: "Socket.io", version: "4.6.2" },
        { name: "JWT", version: "9.0.0" },
      ],

      database: [
        { name: "PostgreSQL", version: "15.3" },
        { name: "Redis", version: "7.0.11" },
        { name: "MongoDB", version: "6.0.5" },
      ],

      devops: [
        { name: "Docker", version: "24.0.2" },
        { name: "AWS", version: "Latest" },
        { name: "GitHub Actions", version: "Latest" },
      ],
    },

    features: [
      {
        title: "Real-time Inventory",
        icon: "Package",
        description:
          "Live inventory tracking with automatic stock level updates and low-stock alerts",
      },
      {
        title: "Advanced Analytics",
        icon: "BarChart3",
        description:
          "Comprehensive sales analytics with customizable dashboards and reporting tools",
      },
      {
        title: "Multi-payment Gateway",
        icon: "CreditCard",
        description:
          "Support for multiple payment methods including Stripe, PayPal, and digital wallets",
      },
      {
        title: "Mobile Responsive",
        icon: "Smartphone",
        description:
          "Fully responsive design optimized for mobile, tablet, and desktop experiences",
      },
      {
        title: "SEO Optimized",
        icon: "Search",
        description:
          "Server-side rendering and optimized meta tags for better search engine visibility",
      },
      {
        title: "Admin Dashboard",
        icon: "Settings",
        description:
          "Comprehensive admin panel for managing products, orders, and customer data",
      },
    ],

    performance: [
      { label: "Page Load Time", value: "1.2s" },
      { label: "Uptime", value: "99.9%" },
      { label: "Core Web Vitals", value: "95/100" },
      { label: "Mobile Score", value: "98/100" },
    ],

    performanceHighlights: [
      "Achieved 40% faster page load times compared to previous version",
      "Implemented lazy loading reducing initial bundle size by 60%",
      "Optimized database queries resulting in 50% faster API responses",
      "Added CDN integration improving global content delivery",
    ],

    teamMembers: [
      {
        id: "sarah-chen",
        name: "Sarah Chen",
        role: "Lead Frontend Developer",
        avatar: "https://images.unsplash.com/photo-1646041805292-fd77781436f9",
        avatarAlt:
          "Professional headshot of Asian woman with shoulder-length black hair wearing navy blazer",
        contribution:
          "Led frontend architecture design and implemented the responsive UI components using React and TypeScript",
        skills: ["React", "TypeScript", "Redux", "CSS"],
      },
      {
        id: "michael-rodriguez",
        name: "Michael Rodriguez",
        role: "Backend Developer",
        avatar: "https://images.unsplash.com/photo-1509472240716-cbcd043e2a2d",
        avatarAlt:
          "Professional headshot of Hispanic man with short dark hair wearing white dress shirt",
        contribution:
          "Developed the microservices architecture and implemented secure payment processing systems",
        skills: ["Node.js", "Express", "PostgreSQL", "AWS"],
      },
      {
        id: "emily-watson",
        name: "Emily Watson",
        role: "UI/UX Designer",
        avatar: "https://images.unsplash.com/photo-1690681875589-0bea473824e5",
        avatarAlt:
          "Professional headshot of blonde woman with blue eyes wearing light blue blouse",
        contribution:
          "Created the user experience design and conducted usability testing to optimize conversion rates",
        skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
      },
      {
        id: "david-kim",
        name: "David Kim",
        role: "DevOps Engineer",
        avatar: "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
        avatarAlt:
          "Professional headshot of Asian man with glasses wearing dark suit jacket",
        contribution:
          "Set up CI/CD pipelines and managed cloud infrastructure for scalable deployment",
        skills: ["Docker", "AWS", "Kubernetes", "CI/CD"],
      },
    ],

    timeline: [
      {
        title: "Project Kickoff & Planning",
        date: "July 2023",
        icon: "Calendar",
        description:
          "Initial requirements gathering, technical architecture planning, and team formation",
        contributor: "Entire Team",
      },
      {
        title: "UI/UX Design Phase",
        date: "August 2023",
        icon: "Palette",
        description:
          "Created wireframes, mockups, and interactive prototypes based on user research",
        contributor: "Emily Watson",
      },
      {
        title: "Backend Development",
        date: "September 2023",
        icon: "Server",
        description:
          "Implemented core backend services, database schema, and API endpoints",
        contributor: "Michael Rodriguez",
      },
      {
        title: "Frontend Implementation",
        date: "October 2023",
        icon: "Code",
        description:
          "Built responsive React components and integrated with backend APIs",
        contributor: "Sarah Chen",
      },
      {
        title: "Testing & Optimization",
        date: "January 2024",
        icon: "TestTube",
        description:
          "Comprehensive testing, performance optimization, and security audits",
        contributor: "David Kim",
      },
      {
        title: "Production Deployment",
        date: "March 2024",
        icon: "Rocket",
        description:
          "Final deployment to production with monitoring and analytics setup",
        contributor: "David Kim",
      },
    ],

    knowledgeSharing: [
      {
        type: "documentation",
        title: "React Performance Optimization Guide",
        description:
          "Best practices for optimizing React applications at scale",
      },
      {
        type: "video",
        title: "Microservices Architecture Walkthrough",
        description:
          "Technical deep-dive into our microservices implementation",
      },
      {
        type: "documentation",
        title: "Payment Integration Security",
        description: "Comprehensive guide to secure payment processing",
      },
    ],

    challenges: [
      {
        title: "Real-time Inventory Synchronization",
        category: "Technical",
        severity: "high",
        problem: `Managing real-time inventory updates across multiple sales channels while preventing overselling was a critical challenge. The system needed to handle concurrent transactions and maintain data consistency across distributed services.`,
        solution: `Implemented an event-driven architecture using Redis pub/sub for real-time updates and PostgreSQL with row-level locking for transaction safety. Added a queue system for handling high-volume inventory changes during peak traffic.`,
        implementation: `// Redis pub/sub for real-time updates
const redis = require('redis');
const client = redis.createClient();

// Publish inventory update
await client.publish('inventory-updates', JSON.stringify({
  productId: 'prod-123',
  quantity: 45,
  timestamp: Date.now()
}));

// Subscribe to updates
client.subscribe('inventory-updates', (message) => {
  const update = JSON.parse(message);
  broadcastToClients(update);
});`,
        results: [
          "Eliminated overselling incidents completely",
          "Reduced inventory sync delays from 30 seconds to real-time",
          "Improved customer satisfaction by 25%",
          "Decreased support tickets related to stock issues by 80%",
        ],

        lessonsLearned:
          "Event-driven architecture is essential for real-time systems, but proper error handling and fallback mechanisms are crucial for reliability.",
      },
      {
        title: "Payment Processing Security",
        category: "Security",
        severity: "high",
        problem: `Ensuring PCI DSS compliance while maintaining a smooth user experience for payment processing. The challenge was implementing secure payment flows without compromising on performance or usability.`,
        solution: `Integrated with Stripe's secure payment processing APIs and implemented tokenization for sensitive data. Added multi-layer security including rate limiting, fraud detection, and secure session management.`,
        implementation: `// Secure payment processing with Stripe
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const paymentIntent = await stripe.paymentIntents.create({
  amount: orderTotal * 100,
  currency: 'usd',
  metadata: { orderId: order.id },
  payment_method_types: ['card']
});

// Verify payment on server
const confirmedPayment = await stripe.paymentIntents.retrieve(
  paymentIntent.id
);`,
        results: [
          "Achieved PCI DSS Level 1 compliance",
          "Zero security incidents since launch",
          "Payment success rate improved to 98.5%",
          "Reduced payment processing time by 40%",
        ],

        lessonsLearned:
          "Security and user experience can coexist when properly implemented. Investing in secure payment infrastructure pays dividends in customer trust.",
      },
      {
        title: "Database Performance Optimization",
        category: "Performance",
        severity: "medium",
        problem: `As the user base grew, database queries became slower, especially for complex analytics and reporting features. The challenge was optimizing performance without compromising data integrity.`,
        solution: `Implemented database indexing strategies, query optimization, and introduced Redis caching for frequently accessed data. Added read replicas for analytics queries to reduce load on the primary database.`,
        implementation: `-- Optimized product search query
CREATE INDEX CONCURRENTLY idx_products_search 
ON products USING GIN(to_tsvector('english', name || ' ' || description));

-- Redis caching implementation
const cachedData = await redis.get(\`product:\${productId}\`);
if (cachedData) {
  return JSON.parse(cachedData);
}

const product = await db.query('SELECT * FROM products WHERE id = $1', [productId]);
await redis.setex(\`product:\${productId}\`, 3600, JSON.stringify(product));`,
        results: [
          "Reduced average query time from 2.5s to 300ms",
          "Improved page load speeds by 60%",
          "Decreased database CPU usage by 45%",
          "Enhanced user experience with faster search results",
        ],

        lessonsLearned:
          "Proactive performance monitoring and optimization are essential for scalable applications. Caching strategies should be implemented early in the development process.",
      },
    ],

    results: {
      metrics: [
        {
          icon: "Users",
          value: "10K+",
          label: "Daily Active Users",
          improvement: "+150% vs previous",
        },
        {
          icon: "ShoppingCart",
          value: "98.5%",
          label: "Conversion Rate",
          improvement: "+25% improvement",
        },
        {
          icon: "Clock",
          value: "1.2s",
          label: "Average Load Time",
          improvement: "40% faster",
        },
        {
          icon: "TrendingUp",
          value: "$2.5M",
          label: "Monthly Revenue",
          improvement: "+180% growth",
        },
      ],

      businessImpact: [
        {
          icon: "DollarSign",
          title: "Revenue Growth",
          description:
            "Significant increase in monthly recurring revenue through improved user experience and conversion optimization",
          value: "+180%",
          metric: "Monthly Revenue",
        },
        {
          icon: "Users",
          title: "User Engagement",
          description:
            "Enhanced user engagement through personalized recommendations and streamlined checkout process",
          value: "+150%",
          metric: "Daily Active Users",
        },
        {
          icon: "Clock",
          title: "Operational Efficiency",
          description:
            "Automated inventory management and order processing reduced manual work and errors",
          value: "75%",
          metric: "Time Saved",
        },
        {
          icon: "Shield",
          title: "Security Compliance",
          description:
            "Achieved industry-standard security compliance with zero security incidents since launch",
          value: "100%",
          metric: "Compliance Score",
        },
      ],

      testimonial: {
        quote:
          "The Daffodil Web Team delivered an exceptional e-commerce platform that exceeded our expectations. The attention to detail, technical expertise, and collaborative approach made this project a tremendous success. Our revenue has increased by 180% since launch.",
        name: "Jennifer Martinez",
        position: "CEO, TechMart Solutions",
        avatar: "https://images.unsplash.com/photo-1704427842764-08000905ac00",
        avatarAlt:
          "Professional headshot of Hispanic woman with long dark hair wearing black business suit",
      },

      technicalAchievements: [
        {
          title: "Microservices Architecture Implementation",
          description:
            "Successfully designed and implemented a scalable microservices architecture that can handle 10x current traffic",
        },
        {
          title: "Real-time Data Synchronization",
          description:
            "Built a robust real-time system for inventory management with zero data inconsistency issues",
        },
        {
          title: "Performance Optimization",
          description:
            "Achieved 95+ Core Web Vitals score through advanced optimization techniques and caching strategies",
        },
        {
          title: "Security Best Practices",
          description:
            "Implemented comprehensive security measures achieving PCI DSS Level 1 compliance",
        },
        {
          title: "Automated Testing Pipeline",
          description:
            "Established 95% code coverage with automated testing and continuous integration",
        },
      ],

      keyLearnings: [
        "Event-driven architecture is crucial for real-time applications at scale",
        "Early performance optimization prevents major refactoring later",
        "User feedback integration throughout development improves final product quality",
        "Comprehensive testing strategies reduce production issues significantly",
        "Security considerations must be built into the architecture from day one",
      ],

      futureEnhancements: [
        "AI-powered product recommendations based on user behavior analysis",
        "Advanced analytics dashboard with predictive insights",
        "Mobile app development for iOS and Android platforms",
        "Integration with additional payment gateways and digital wallets",
        "Multi-language and multi-currency support for global expansion",
      ],
    },
  };

  // Mock related projects data
  const relatedProjects = [
    {
      id: "inventory-system",
      title: "Smart Inventory Management",
      description:
        "AI-powered inventory management system with predictive analytics and automated reordering capabilities",
      image: "https://images.unsplash.com/photo-1701313056413-0915e1adf204",
      imageAlt:
        "Modern warehouse with automated inventory management system showing digital displays and robotic equipment",
      status: "In Progress",
      duration: "6 months",
      technologies: ["Python", "TensorFlow", "React", "PostgreSQL"],
      teamMembers: [
        {
          avatar:
            "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
          avatarAlt:
            "Professional headshot of Asian man with glasses wearing dark suit jacket",
        },
        {
          avatar:
            "https://images.unsplash.com/photo-1646041805292-fd77781436f9",
          avatarAlt:
            "Professional headshot of Asian woman with shoulder-length black hair wearing navy blazer",
        },
      ],
    },
    {
      id: "analytics-dashboard",
      title: "Business Analytics Platform",
      description:
        "Comprehensive analytics platform providing real-time insights and customizable reporting for business intelligence",
      image: "https://images.unsplash.com/photo-1630540926052-5c8a71baf0fb",
      imageAlt:
        "Multiple computer monitors displaying colorful business analytics charts and data visualization dashboards",
      status: "Completed",
      duration: "4 months",
      technologies: ["React", "D3.js", "Node.js", "MongoDB"],
      teamMembers: [
        {
          avatar:
            "https://images.unsplash.com/photo-1509472240716-cbcd043e2a2d",
          avatarAlt:
            "Professional headshot of Hispanic man with short dark hair wearing white dress shirt",
        },
        {
          avatar:
            "https://images.unsplash.com/photo-1690681875589-0bea473824e5",
          avatarAlt:
            "Professional headshot of blonde woman with blue eyes wearing light blue blouse",
        },
        {
          avatar:
            "https://images.unsplash.com/photo-1724128195747-dd25cba7860f",
          avatarAlt:
            "Professional headshot of Caucasian man with brown hair wearing navy blue suit",
        },
      ],
    },
    {
      id: "mobile-app",
      title: "Customer Mobile App",
      description:
        "Native mobile application for iOS and Android with offline capabilities and push notifications",
      image: "https://images.unsplash.com/photo-1607270787560-406a02164403",
      imageAlt:
        "Hands holding smartphone displaying modern mobile app interface with clean design and colorful elements",
      status: "Planning",
      duration: "8 months",
      technologies: ["React Native", "Firebase", "Redux", "TypeScript"],
      teamMembers: [
        {
          avatar:
            "https://images.unsplash.com/photo-1690681875589-0bea473824e5",
          avatarAlt:
            "Professional headshot of blonde woman with blue eyes wearing light blue blouse",
        },
        {
          avatar:
            "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
          avatarAlt:
            "Professional headshot of Asian man with glasses wearing dark suit jacket",
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-8">
            {/* Project Header */}
            <ProjectHeader project={project} />

            {/* Technical Overview */}
            <TechnicalOverview project={project} />

            {/* Team Collaboration */}
            <TeamCollaboration project={project} />

            {/* Challenges & Solutions */}
            <ChallengesSolutions project={project} />

            {/* Project Results */}
            <ProjectResults project={project} />

            {/* Related Projects */}
            <RelatedProjects relatedProjects={relatedProjects} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;
