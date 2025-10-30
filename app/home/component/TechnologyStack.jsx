import React, { useState } from "react";
import Icon from "../../../components/AppIcon";

const TechnologyStack = () => {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const technologies = {
    frontend: {
      title: "Frontend Development",
      description:
        "Modern, responsive user interfaces built with cutting-edge frameworks",
      icon: "Monitor",
      color: "from-daffodil to-spring-green",
      tools: [
        {
          name: "React 18",
          level: 95,
          description:
            "Advanced hooks, concurrent features, and performance optimization",
        },
        {
          name: "TypeScript",
          level: 90,
          description: "Type-safe development with advanced patterns",
        },
        {
          name: "Next.js",
          level: 88,
          description: "Full-stack React framework with SSR/SSG",
        },
        {
          name: "Tailwind CSS",
          level: 92,
          description: "Utility-first CSS framework for rapid UI development",
        },
        {
          name: "Framer Motion",
          level: 85,
          description: "Production-ready motion library for React",
        },
        {
          name: "Vite",
          level: 87,
          description: "Lightning-fast build tool and development server",
        },
      ],
    },
    backend: {
      title: "Backend Development",
      description: "Scalable server architectures and robust API development",
      icon: "Server",
      color: "from-forest-green to-spring-green",
      tools: [
        {
          name: "Node.js",
          level: 93,
          description:
            "High-performance JavaScript runtime for server-side development",
        },
        {
          name: "Python",
          level: 89,
          description:
            "Versatile language for web development and data processing",
        },
        {
          name: "Express.js",
          level: 91,
          description: "Minimal and flexible Node.js web application framework",
        },
        {
          name: "PostgreSQL",
          level: 86,
          description: "Advanced open-source relational database",
        },
        {
          name: "MongoDB",
          level: 84,
          description: "NoSQL database for flexible, scalable applications",
        },
        {
          name: "Redis",
          level: 82,
          description:
            "In-memory data structure store for caching and sessions",
        },
      ],
    },
    devops: {
      title: "DevOps & Infrastructure",
      description: "Cloud deployment, automation, and monitoring solutions",
      icon: "Cloud",
      color: "from-coral-accent to-daffodil",
      tools: [
        {
          name: "Docker",
          level: 88,
          description: "Containerization platform for consistent deployments",
        },
        {
          name: "AWS",
          level: 85,
          description: "Comprehensive cloud computing platform",
        },
        {
          name: "Kubernetes",
          level: 80,
          description: "Container orchestration for scalable applications",
        },
        {
          name: "GitHub Actions",
          level: 87,
          description: "CI/CD automation directly integrated with Git",
        },
        {
          name: "Nginx",
          level: 83,
          description: "High-performance web server and reverse proxy",
        },
        {
          name: "Terraform",
          level: 78,
          description: "Infrastructure as code for cloud resource management",
        },
      ],
    },
    mobile: {
      title: "Mobile Development",
      description: "Cross-platform mobile applications with native performance",
      icon: "Smartphone",
      color: "from-spring-green to-forest-green",
      tools: [
        {
          name: "React Native",
          level: 89,
          description: "Cross-platform mobile development with React",
        },
        {
          name: "Flutter",
          level: 82,
          description: "Google's UI toolkit for natively compiled applications",
        },
        {
          name: "Expo",
          level: 85,
          description: "Platform for universal React applications",
        },
        {
          name: "Swift",
          level: 75,
          description: "Native iOS development language",
        },
        {
          name: "Kotlin",
          level: 73,
          description: "Modern programming language for Android development",
        },
        {
          name: "Firebase",
          level: 86,
          description: "Backend-as-a-Service platform for mobile apps",
        },
      ],
    },
  };

  const categories = Object.keys(technologies);

  return (
    <section className="py-16 bg-gradient-to-br from-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Technology Stack
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We leverage modern technologies and proven frameworks to build
            scalable, maintainable solutions that stand the test of time.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories?.map((category) => {
            const tech = technologies?.[category];
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-natural ${
                  activeCategory === category
                    ? "bg-forest-green text-white shadow-soft"
                    : "bg-card border border-border text-foreground hover:bg-muted"
                }`}
              >
                <Icon name={tech?.icon} size={18} />
                <span className="hidden sm:inline">{tech?.title}</span>
                <span className="sm:hidden">
                  {tech?.title?.split(" ")?.[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Content */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-soft">
          <div
            className={`bg-gradient-to-r ${technologies?.[activeCategory]?.color} p-8 text-white`}
          >
            <div className="flex items-center space-x-4 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Icon name={technologies?.[activeCategory]?.icon} size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">
                  {technologies?.[activeCategory]?.title}
                </h3>
                <p className="text-white/90">
                  {technologies?.[activeCategory]?.description}
                </p>
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {technologies?.[activeCategory]?.tools?.map((tool, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-foreground">
                      {tool?.name}
                    </h4>
                    <span className="text-sm text-muted-foreground font-medium">
                      {tool?.level}%
                    </span>
                  </div>

                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-forest-green to-spring-green h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${tool?.level}%` }}
                    ></div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tool?.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">
          <div className="text-center p-6 bg-card border border-border rounded-xl">
            <div className="w-12 h-12 bg-daffodil/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Code" size={24} className="text-forest-green" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">15+</div>
            <div className="text-sm text-muted-foreground">
              Programming Languages
            </div>
          </div>

          <div className="text-center p-6 bg-card border border-border rounded-xl">
            <div className="w-12 h-12 bg-spring-green/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Layers" size={24} className="text-forest-green" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">25+</div>
            <div className="text-sm text-muted-foreground">
              Frameworks & Libraries
            </div>
          </div>

          <div className="text-center p-6 bg-card border border-border rounded-xl">
            <div className="w-12 h-12 bg-coral-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Database" size={24} className="text-forest-green" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">8+</div>
            <div className="text-sm text-muted-foreground">
              Database Systems
            </div>
          </div>

          <div className="text-center p-6 bg-card border border-border rounded-xl">
            <div className="w-12 h-12 bg-forest-green/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Icon name="Zap" size={24} className="text-forest-green" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-2">99.9%</div>
            <div className="text-sm text-muted-foreground">
              Uptime Achievement
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyStack;
