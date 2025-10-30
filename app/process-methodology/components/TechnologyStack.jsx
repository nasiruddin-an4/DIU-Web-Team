import React, { useState } from "react";
import Icon from "../../../components/AppIcon";

const TechnologyStack = () => {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const techStack = {
    frontend: {
      title: "Frontend Development",
      icon: "Monitor",
      description:
        "Modern, responsive user interfaces with optimal performance",
      technologies: [
        {
          name: "React 18",
          category: "Framework",
          description:
            "Component-based UI library with hooks and concurrent features",
          usage: "Primary frontend framework for all projects",
          experience: "Expert",
          icon: "Code",
        },
        {
          name: "Next.js 14",
          category: "Meta-Framework",
          description:
            "Full-stack React framework with App Router and server components",
          usage: "SSR, SSG, and full-stack applications",
          experience: "Advanced",
          icon: "Layers",
        },
        {
          name: "Tailwind CSS",
          category: "Styling",
          description: "Utility-first CSS framework for rapid UI development",
          usage: "Primary styling solution across all projects",
          experience: "Expert",
          icon: "Palette",
        },
        {
          name: "TypeScript",
          category: "Language",
          description: "Typed superset of JavaScript for better code quality",
          usage: "Type safety and enhanced developer experience",
          experience: "Advanced",
          icon: "FileCode",
        },
      ],
    },
    backend: {
      title: "Backend Development",
      icon: "Server",
      description: "Scalable server-side solutions and API development",
      technologies: [
        {
          name: "Node.js",
          category: "Runtime",
          description: "JavaScript runtime for server-side development",
          usage: "API development and server-side logic",
          experience: "Advanced",
          icon: "Cpu",
        },
        {
          name: "Express.js",
          category: "Framework",
          description: "Minimal and flexible Node.js web application framework",
          usage: "RESTful API development and middleware",
          experience: "Expert",
          icon: "Zap",
        },
        {
          name: "PostgreSQL",
          category: "Database",
          description: "Advanced open-source relational database system",
          usage: "Primary database for complex applications",
          experience: "Advanced",
          icon: "Database",
        },
        {
          name: "Prisma",
          category: "ORM",
          description: "Type-safe database client and query builder",
          usage: "Database modeling and query optimization",
          experience: "Intermediate",
          icon: "Link",
        },
      ],
    },
    devops: {
      title: "DevOps & Deployment",
      icon: "Cloud",
      description: "Automated deployment and infrastructure management",
      technologies: [
        {
          name: "Docker",
          category: "Containerization",
          description:
            "Platform for developing and shipping applications in containers",
          usage: "Application containerization and deployment",
          experience: "Advanced",
          icon: "Package",
        },
        {
          name: "GitHub Actions",
          category: "CI/CD",
          description: "Automated workflows for testing and deployment",
          usage: "Continuous integration and deployment pipelines",
          experience: "Advanced",
          icon: "GitBranch",
        },
        {
          name: "Vercel",
          category: "Hosting",
          description: "Platform for frontend frameworks and static sites",
          usage: "Frontend application deployment and hosting",
          experience: "Expert",
          icon: "Globe",
        },
        {
          name: "AWS",
          category: "Cloud Platform",
          description: "Comprehensive cloud computing services",
          usage: "Scalable infrastructure and cloud services",
          experience: "Intermediate",
          icon: "Cloud",
        },
      ],
    },
    tools: {
      title: "Development Tools",
      icon: "Wrench",
      description: "Essential tools for efficient development workflow",
      technologies: [
        {
          name: "VS Code",
          category: "IDE",
          description: "Lightweight but powerful source code editor",
          usage: "Primary development environment",
          experience: "Expert",
          icon: "Code2",
        },
        {
          name: "Git",
          category: "Version Control",
          description: "Distributed version control system",
          usage: "Source code management and collaboration",
          experience: "Expert",
          icon: "GitBranch",
        },
        {
          name: "Figma",
          category: "Design",
          description: "Collaborative interface design tool",
          usage: "UI/UX design and prototyping",
          experience: "Advanced",
          icon: "Figma",
        },
        {
          name: "Jira",
          category: "Project Management",
          description: "Agile project management and issue tracking",
          usage: "Sprint planning and task management",
          experience: "Advanced",
          icon: "Kanban",
        },
      ],
    },
  };

  const categories = Object.keys(techStack);
  const activeStackData = techStack?.[activeCategory];

  const getExperienceColor = (experience) => {
    switch (experience) {
      case "Expert":
        return "text-success bg-success/10 border-success/20";
      case "Advanced":
        return "text-primary bg-primary/10 border-primary/20";
      case "Intermediate":
        return "text-warning bg-warning/10 border-warning/20";
      default:
        return "text-muted-foreground bg-muted border-border";
    }
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Technology Stack & Tools
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Cutting-edge technologies and proven tools that power our
            development process and ensure project success.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Category Selector */}
          <div className="lg:col-span-1">
            <div className="space-y-2">
              {categories?.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`w-full text-left p-4 rounded-lg border transition-natural ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground border-primary shadow-soft"
                      : "bg-card text-foreground border-border hover:border-primary/20 hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon
                      name={techStack?.[category]?.icon}
                      size={20}
                      className={
                        activeCategory === category
                          ? "text-primary-foreground"
                          : "text-primary"
                      }
                    />
                    <div>
                      <h3 className="font-semibold text-sm">
                        {techStack?.[category]?.title}
                      </h3>
                      <p
                        className={`text-xs mt-1 ${
                          activeCategory === category
                            ? "text-primary-foreground/80"
                            : "text-muted-foreground"
                        }`}
                      >
                        {techStack?.[category]?.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Technology Details */}
          <div className="lg:col-span-3">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon
                    name={activeStackData?.icon}
                    size={24}
                    className="text-primary"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {activeStackData?.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {activeStackData?.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {activeStackData?.technologies?.map((tech, index) => (
                  <div
                    key={index}
                    className="bg-muted/30 border border-border rounded-lg p-4"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon
                            name={tech?.icon}
                            size={16}
                            className="text-primary"
                          />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">
                            {tech?.name}
                          </h4>
                          <span className="text-xs text-muted-foreground">
                            {tech?.category}
                          </span>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs rounded-full border ${getExperienceColor(
                          tech?.experience
                        )}`}
                      >
                        {tech?.experience}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3">
                      {tech?.description}
                    </p>

                    <div className="flex items-start space-x-2">
                      <Icon
                        name="ArrowRight"
                        size={12}
                        className="text-primary mt-1 flex-shrink-0"
                      />
                      <span className="text-xs text-muted-foreground">
                        {tech?.usage}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon
                      name="TrendingUp"
                      size={16}
                      className="text-success"
                    />
                    <span className="text-sm text-muted-foreground">
                      Continuously updated with latest versions and best
                      practices
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-xs">
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-success rounded-full"></div>
                      <span className="text-muted-foreground">Expert</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-muted-foreground">Advanced</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <div className="w-2 h-2 bg-warning rounded-full"></div>
                      <span className="text-muted-foreground">
                        Intermediate
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyStack;
