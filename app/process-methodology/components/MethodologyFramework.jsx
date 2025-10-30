import React, { useState } from "react";
import Icon from "../../../components/AppIcon";

const MethodologyFramework = () => {
  const [activeFramework, setActiveFramework] = useState("agile");

  const frameworks = [
    {
      id: "agile",
      name: "Agile Development",
      icon: "Zap",
      description:
        "Iterative development with continuous feedback and adaptation",
      principles: [
        "Sprint-based development cycles (2-week iterations)",
        "Daily standups and regular retrospectives",
        "Continuous client collaboration and feedback",
        "Adaptive planning and flexible scope management",
      ],
      tools: ["Jira", "Slack", "GitHub", "Figma"],
      benefits: [
        "Faster time to market",
        "Higher client satisfaction",
        "Reduced project risks",
        "Improved team collaboration",
      ],
    },
    {
      id: "devops",
      name: "DevOps Integration",
      icon: "GitBranch",
      description: "Seamless integration between development and operations",
      principles: [
        "Continuous Integration and Continuous Deployment (CI/CD)",
        "Infrastructure as Code (IaC) practices",
        "Automated testing and quality gates",
        "Monitoring and observability implementation",
      ],
      tools: ["Docker", "GitHub Actions", "Vercel", "Sentry"],
      benefits: [
        "Automated deployments",
        "Reduced manual errors",
        "Faster feedback loops",
        "Improved system reliability",
      ],
    },
    {
      id: "quality",
      name: "Quality Assurance",
      icon: "Shield",
      description: "Comprehensive testing and quality control processes",
      principles: [
        "Test-Driven Development (TDD) approach",
        "Automated unit and integration testing",
        "Code review and pair programming",
        "Performance and security testing",
      ],
      tools: ["Jest", "Cypress", "ESLint", "Lighthouse"],
      benefits: [
        "Higher code quality",
        "Fewer production bugs",
        "Better maintainability",
        "Enhanced security",
      ],
    },
  ];

  const activeFrameworkData = frameworks?.find(
    (f) => f?.id === activeFramework
  );

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Methodology Framework
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our development approach combines industry best practices with
            proven methodologies to ensure consistent, high-quality results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Framework Selector */}
          <div className="lg:col-span-1">
            <div className="space-y-3">
              {frameworks?.map((framework) => (
                <button
                  key={framework?.id}
                  onClick={() => setActiveFramework(framework?.id)}
                  className={`w-full text-left p-4 rounded-lg border transition-natural ${
                    activeFramework === framework?.id
                      ? "bg-primary text-primary-foreground border-primary shadow-soft"
                      : "bg-card text-foreground border-border hover:border-primary/20 hover:bg-muted/50"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon
                      name={framework?.icon}
                      size={20}
                      className={
                        activeFramework === framework?.id
                          ? "text-primary-foreground"
                          : "text-primary"
                      }
                    />
                    <div>
                      <h3 className="font-semibold text-sm">
                        {framework?.name}
                      </h3>
                      <p
                        className={`text-xs mt-1 ${
                          activeFramework === framework?.id
                            ? "text-primary-foreground/80"
                            : "text-muted-foreground"
                        }`}
                      >
                        {framework?.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Framework Details */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon
                    name={activeFrameworkData?.icon}
                    size={24}
                    className="text-primary"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {activeFrameworkData?.name}
                  </h3>
                  <p className="text-muted-foreground">
                    {activeFrameworkData?.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Principles */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                    <Icon name="BookOpen" size={16} className="text-primary" />
                    <span>Core Principles</span>
                  </h4>
                  <ul className="space-y-2">
                    {activeFrameworkData?.principles?.map(
                      (principle, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Icon
                            name="CheckCircle"
                            size={14}
                            className="text-success mt-0.5 flex-shrink-0"
                          />
                          <span className="text-sm text-muted-foreground">
                            {principle}
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                {/* Benefits */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                    <Icon
                      name="TrendingUp"
                      size={16}
                      className="text-primary"
                    />
                    <span>Key Benefits</span>
                  </h4>
                  <ul className="space-y-2">
                    {activeFrameworkData?.benefits?.map((benefit, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <Icon
                          name="Star"
                          size={14}
                          className="text-daffodil mt-0.5 flex-shrink-0"
                        />
                        <span className="text-sm text-muted-foreground">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tools */}
              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Wrench" size={16} className="text-primary" />
                  <span>Tools & Technologies</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeFrameworkData?.tools?.map((tool, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full border border-border"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodologyFramework;
