import React from "react";
import Icon from "../../../components/AppIcon";

const ProcessOverview = () => {
  const processPhases = [
    {
      id: 1,
      phase: "Discovery & Planning",
      duration: "1-2 weeks",
      icon: "Search",
      color: "from-blue-500 to-blue-600",
      description:
        "Requirements gathering, stakeholder interviews, technical feasibility analysis, and project roadmap creation.",
      activities: [
        "Client consultation and requirement analysis",
        "Technical architecture planning",
        "Resource allocation and timeline estimation",
        "Risk assessment and mitigation strategies",
      ],
    },
    {
      id: 2,
      phase: "Design & Prototyping",
      duration: "2-3 weeks",
      icon: "Palette",
      color: "from-purple-500 to-purple-600",
      description:
        "User experience design, interface mockups, interactive prototypes, and design system establishment.",
      activities: [
        "User journey mapping and wireframing",
        "Visual design and brand integration",
        "Interactive prototype development",
        "Design system documentation",
      ],
    },
    {
      id: 3,
      phase: "Development & Testing",
      duration: "4-8 weeks",
      icon: "Code",
      color: "from-spring-green to-forest-green",
      description:
        "Iterative development cycles, continuous integration, automated testing, and quality assurance protocols.",
      activities: [
        "Sprint-based development cycles",
        "Automated testing implementation",
        "Code review and quality checks",
        "Performance optimization",
      ],
    },
    {
      id: 4,
      phase: "Deployment & Launch",
      duration: "1 week",
      icon: "Rocket",
      color: "from-coral-accent to-red-500",
      description:
        "Production deployment, monitoring setup, performance validation, and go-live support.",
      activities: [
        "Production environment setup",
        "Deployment automation",
        "Monitoring and analytics integration",
        "Launch support and documentation",
      ],
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Development Lifecycle Overview
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our structured approach ensures consistent quality, transparent
            communication, and successful project delivery through proven
            methodologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processPhases?.map((phase, index) => (
            <div key={phase?.id} className="relative group">
              {/* Connection Line */}
              {index < processPhases?.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-6 h-0.5 bg-gradient-to-r from-border to-transparent z-10"></div>
              )}

              <div className="bg-card border border-border rounded-xl p-6 h-full transition-natural hover:shadow-medium group-hover:border-primary/20">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${phase?.color} flex items-center justify-center shadow-soft`}
                  >
                    <Icon name={phase?.icon} size={24} className="text-white" />
                  </div>
                  <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
                    {phase?.duration}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-3">
                  {phase?.phase}
                </h3>

                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {phase?.description}
                </p>

                <div className="space-y-2">
                  {phase?.activities?.map((activity, actIndex) => (
                    <div key={actIndex} className="flex items-start space-x-2">
                      <Icon
                        name="ArrowRight"
                        size={12}
                        className="text-primary mt-1 flex-shrink-0"
                      />
                      <span className="text-xs text-muted-foreground leading-relaxed">
                        {activity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessOverview;
