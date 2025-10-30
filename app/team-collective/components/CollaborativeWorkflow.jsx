import React, { useState } from "react";
import Icon from "../../../components/AppIcon";

const CollaborativeWorkflow = () => {
  const [activePhase, setActivePhase] = useState(0);

  const workflowPhases = [
    {
      id: 0,
      title: "Discovery & Alignment",
      duration: "1-2 weeks",
      description:
        "We start every project by understanding not just what needs to be built, but why it matters and how it fits into the bigger picture.",
      icon: "Search",
      color: "from-blue-500 to-blue-600",
      activities: [
        "Stakeholder interviews and requirement gathering",
        "Technical feasibility assessment with full team input",
        "Collaborative project scope definition",
        "Risk identification and mitigation planning",
      ],
      tools: ["Miro", "Notion", "Slack", "Zoom"],
      outcome: "Shared understanding and clear project roadmap",
    },
    {
      id: 1,
      title: "Collaborative Planning",
      duration: "3-5 days",
      description:
        "Our entire team contributes to architecture decisions, technology choices, and implementation strategies through structured collaboration sessions.",
      icon: "GitBranch",
      color: "from-spring-green to-forest-green",
      activities: [
        "Architecture design sessions with cross-functional input",
        "Technology stack evaluation and consensus building",
        "Sprint planning with capacity-based task distribution",
        "Quality standards and testing strategy alignment",
      ],
      tools: ["Figma", "GitHub", "Linear", "Confluence"],
      outcome: "Comprehensive project blueprint with team buy-in",
    },
    {
      id: 2,
      title: "Transparent Development",
      duration: "Ongoing",
      description:
        "Development happens in the open with real-time collaboration, continuous integration, and transparent progress tracking for all stakeholders.",
      icon: "Code",
      color: "from-daffodil to-amber-500",
      activities: [
        "Daily standups with transparent blockers discussion",
        "Pair programming and collaborative code reviews",
        "Real-time progress updates and milestone tracking",
        "Continuous integration with automated quality checks",
      ],
      tools: ["VS Code Live Share", "GitHub Actions", "Vercel", "Sentry"],
      outcome: "High-quality code with shared knowledge ownership",
    },
    {
      id: 3,
      title: "Iterative Feedback",
      duration: "Weekly cycles",
      description:
        "Regular feedback loops ensure we're building the right thing while maintaining quality and addressing concerns proactively.",
      icon: "RefreshCw",
      color: "from-coral-accent to-red-500",
      activities: [
        "Weekly demo sessions with stakeholder feedback",
        "User testing integration and insight sharing",
        "Performance monitoring and optimization reviews",
        "Retrospectives for continuous process improvement",
      ],
      tools: ["Loom", "Hotjar", "Lighthouse", "Retrium"],
      outcome: "Validated features with optimized user experience",
    },
    {
      id: 4,
      title: "Knowledge Transfer",
      duration: "1 week",
      description:
        "Project completion includes comprehensive documentation, training, and knowledge transfer to ensure long-term success and maintainability.",
      icon: "BookOpen",
      color: "from-purple-500 to-purple-600",
      activities: [
        "Comprehensive documentation creation and review",
        "Client team training and knowledge transfer sessions",
        "Maintenance guidelines and best practices sharing",
        "Post-launch support planning and handover",
      ],
      tools: ["GitBook", "Loom", "Postman", "Slack Connect"],
      outcome: "Empowered client team with sustainable solution",
    },
  ];

  const activeWorkflow = workflowPhases?.[activePhase];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center">
              <Icon name="Workflow" size={20} className="text-forest-green" />
            </div>
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              Our Process
            </span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Collaborative Workflow in Action
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our workflow isn't just about getting things done—it's about getting
            them done together, with transparency, quality, and shared ownership
            at every step.
          </p>
        </div>

        {/* Workflow Navigation */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {workflowPhases?.map((phase, index) => (
              <button
                key={phase?.id}
                onClick={() => setActivePhase(index)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-natural ${
                  activePhase === index
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "bg-card border border-border text-foreground hover:bg-muted"
                }`}
              >
                <Icon name={phase?.icon} size={16} />
                <span className="hidden sm:inline">{phase?.title}</span>
                <span className="sm:hidden">{index + 1}</span>
              </button>
            ))}
          </div>

          {/* Progress Bar */}
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-border rounded-full"></div>
            <div
              className="absolute top-1/2 left-0 h-1 bg-primary rounded-full transition-all duration-500"
              style={{
                width: `${((activePhase + 1) / workflowPhases?.length) * 100}%`,
              }}
            ></div>
            <div className="relative flex justify-between">
              {workflowPhases?.map((_, index) => (
                <div
                  key={index}
                  className={`w-4 h-4 rounded-full border-2 transition-natural ${
                    index <= activePhase
                      ? "bg-primary border-primary"
                      : "bg-background border-border"
                  }`}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Active Phase Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-card border border-border rounded-xl p-8">
              {/* Phase Header */}
              <div className="flex items-start space-x-4 mb-6">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${activeWorkflow?.color} rounded-lg flex items-center justify-center flex-shrink-0`}
                >
                  <Icon
                    name={activeWorkflow?.icon}
                    size={24}
                    className="text-white"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-2xl font-bold text-foreground">
                      {activeWorkflow?.title}
                    </h3>
                    <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                      {activeWorkflow?.duration}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    {activeWorkflow?.description}
                  </p>
                </div>
              </div>

              {/* Activities */}
              <div className="space-y-4">
                <h4 className="font-semibold text-foreground">
                  Key Activities
                </h4>
                <div className="grid sm:grid-cols-2 gap-3">
                  {activeWorkflow?.activities?.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-5 h-5 bg-success rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Icon name="Check" size={12} className="text-white" />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {activity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcome */}
              <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Target" size={16} className="text-primary" />
                  <span className="font-medium text-foreground">
                    Expected Outcome
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {activeWorkflow?.outcome}
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tools Used */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h4 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
                <Icon name="Tool" size={18} />
                <span>Tools & Platforms</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeWorkflow?.tools?.map((tool, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Team Involvement */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h4 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
                <Icon name="Users" size={18} />
                <span>Team Involvement</span>
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Developers
                  </span>
                  <div className="flex -space-x-2">
                    {[1, 2, 3]?.map((i) => (
                      <div
                        key={i}
                        className="w-6 h-6 bg-primary rounded-full border-2 border-card"
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Designers
                  </span>
                  <div className="flex -space-x-2">
                    {[1, 2]?.map((i) => (
                      <div
                        key={i}
                        className="w-6 h-6 bg-spring-green rounded-full border-2 border-card"
                      ></div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Project Lead
                  </span>
                  <div className="w-6 h-6 bg-daffodil rounded-full border-2 border-card"></div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h4 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
                <Icon name="BarChart3" size={18} />
                <span>Phase Statistics</span>
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Avg. Duration
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {activeWorkflow?.duration}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Success Rate
                  </span>
                  <span className="text-sm font-medium text-success">98%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">
                    Client Satisfaction
                  </span>
                  <span className="text-sm font-medium text-success">
                    4.9/5
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollaborativeWorkflow;
