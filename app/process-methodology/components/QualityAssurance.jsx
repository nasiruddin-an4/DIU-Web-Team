import React from "react";
import Icon from "../../../components/AppIcon";

const QualityAssurance = () => {
  const qaProtocols = [
    {
      id: 1,
      title: "Code Review Process",
      icon: "Eye",
      description:
        "Systematic peer review ensuring code quality and knowledge sharing",
      steps: [
        "Pull request creation with detailed description",
        "Automated testing and linting checks",
        "Peer review by senior team members",
        "Approval and merge with documentation",
      ],
      metrics: {
        coverage: "95%",
        reviewTime: "< 24hrs",
        defectRate: "< 2%",
      },
    },
    {
      id: 2,
      title: "Testing Strategy",
      icon: "TestTube",
      description:
        "Multi-layered testing approach covering all application aspects",
      steps: [
        "Unit tests for individual components",
        "Integration tests for API endpoints",
        "End-to-end testing for user workflows",
        "Performance and accessibility testing",
      ],
      metrics: {
        coverage: "90%",
        reviewTime: "Automated",
        defectRate: "< 1%",
      },
    },
    {
      id: 3,
      title: "Performance Monitoring",
      icon: "Activity",
      description:
        "Continuous monitoring and optimization of application performance",
      steps: [
        "Core Web Vitals tracking and optimization",
        "Real-time error monitoring and alerting",
        "Performance budgets and threshold alerts",
        "Regular performance audits and reports",
      ],
      metrics: {
        coverage: "100%",
        reviewTime: "Real-time",
        defectRate: "< 0.5%",
      },
    },
  ];

  const testingPyramid = [
    {
      level: "E2E Tests",
      percentage: 10,
      color: "bg-red-500",
      description: "User journey validation",
      tools: ["Cypress", "Playwright"],
    },
    {
      level: "Integration Tests",
      percentage: 30,
      color: "bg-daffodil",
      description: "API and component integration",
      tools: ["Jest", "React Testing Library"],
    },
    {
      level: "Unit Tests",
      percentage: 60,
      color: "bg-spring-green",
      description: "Individual function testing",
      tools: ["Jest", "Vitest"],
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Quality Assurance Protocols
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive quality control processes ensuring reliable,
            maintainable, and high-performance applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* QA Protocols */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Quality Control Process
            </h3>
            <div className="space-y-6">
              {qaProtocols?.map((protocol) => (
                <div
                  key={protocol?.id}
                  className="bg-card border border-border rounded-lg p-6"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon
                        name={protocol?.icon}
                        size={20}
                        className="text-primary"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-2">
                        {protocol?.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        {protocol?.description}
                      </p>

                      <div className="space-y-2 mb-4">
                        {protocol?.steps?.map((step, index) => (
                          <div
                            key={index}
                            className="flex items-start space-x-2"
                          >
                            <span className="w-5 h-5 bg-primary/20 text-primary text-xs rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              {index + 1}
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {step}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-4 text-xs">
                        <div className="flex items-center space-x-1">
                          <Icon
                            name="Target"
                            size={12}
                            className="text-success"
                          />
                          <span className="text-muted-foreground">
                            Coverage: {protocol?.metrics?.coverage}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon
                            name="Clock"
                            size={12}
                            className="text-warning"
                          />
                          <span className="text-muted-foreground">
                            Review: {protocol?.metrics?.reviewTime}
                          </span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Icon name="Bug" size={12} className="text-error" />
                          <span className="text-muted-foreground">
                            Defects: {protocol?.metrics?.defectRate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testing Pyramid */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-6">
              Testing Strategy Pyramid
            </h3>
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="space-y-4">
                {testingPyramid?.map((level, index) => (
                  <div key={index} className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-foreground">
                        {level?.level}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {level?.percentage}%
                      </span>
                    </div>

                    <div className="w-full bg-muted rounded-full h-8 mb-2">
                      <div
                        className={`h-8 rounded-full ${level?.color} flex items-center justify-center`}
                        style={{ width: `${level?.percentage}%` }}
                      >
                        <span className="text-white text-xs font-medium">
                          {level?.percentage}%
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2">
                      {level?.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {level?.tools?.map((tool, toolIndex) => (
                        <span
                          key={toolIndex}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded border border-border"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="Info" size={16} className="text-primary" />
                  <span>
                    Testing pyramid ensures comprehensive coverage with optimal
                    resource allocation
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

export default QualityAssurance;
