import React from "react";
import Icon from "../../../components/AppIcon";

const ContinuousImprovement = () => {
  const improvementCycle = [
    {
      phase: "Measure",
      icon: "BarChart3",
      description: "Collect metrics and performance data",
      activities: [
        "Performance monitoring and analytics",
        "User feedback and satisfaction surveys",
        "Code quality metrics and technical debt assessment",
        "Team velocity and productivity tracking",
      ],
      tools: ["Google Analytics", "Sentry", "SonarQube", "Jira"],
    },
    {
      phase: "Analyze",
      icon: "Search",
      description: "Identify patterns and improvement opportunities",
      activities: [
        "Data analysis and trend identification",
        "Root cause analysis for issues",
        "Bottleneck identification in workflows",
        "Best practice research and benchmarking",
      ],
      tools: ["Tableau", "Retrospective Tools", "Miro", "Notion"],
    },
    {
      phase: "Improve",
      icon: "TrendingUp",
      description: "Implement changes and optimizations",
      activities: [
        "Process refinement and optimization",
        "Tool adoption and workflow enhancement",
        "Training and skill development programs",
        "Technology stack updates and migrations",
      ],
      tools: [
        "Training Platforms",
        "New Technologies",
        "Process Documentation",
        "Automation Tools",
      ],
    },
    {
      phase: "Control",
      icon: "Shield",
      description: "Monitor and sustain improvements",
      activities: [
        "Change impact monitoring",
        "Process standardization and documentation",
        "Team adoption and compliance tracking",
        "Continuous feedback loop establishment",
      ],
      tools: [
        "Monitoring Dashboards",
        "Documentation Systems",
        "Feedback Tools",
        "Quality Gates",
      ],
    },
  ];

  const learningInitiatives = [
    {
      title: "Technology Exploration",
      icon: "Lightbulb",
      frequency: "Monthly",
      description: "Regular evaluation and adoption of emerging technologies",
      examples: [
        "React 18 concurrent features adoption",
        "Next.js 14 App Router migration",
        "AI-powered development tools integration",
        "Performance optimization techniques",
      ],
    },
    {
      title: "Process Optimization",
      icon: "Settings",
      frequency: "Quarterly",
      description: "Systematic review and enhancement of development workflows",
      examples: [
        "CI/CD pipeline improvements",
        "Code review process refinement",
        "Testing strategy enhancement",
        "Deployment automation upgrades",
      ],
    },
    {
      title: "Team Development",
      icon: "Users",
      frequency: "Ongoing",
      description: "Continuous skill building and knowledge sharing programs",
      examples: [
        "Internal tech talks and workshops",
        "External conference participation",
        "Certification and training programs",
        "Mentorship and pair programming",
      ],
    },
  ];

  const feedbackLoops = [
    {
      source: "Client Feedback",
      icon: "MessageSquare",
      frequency: "Weekly",
      method: "Regular check-ins and reviews",
      impact: "Product direction and feature prioritization",
      actionItems: [
        "Feature adjustments",
        "UX improvements",
        "Priority realignment",
      ],
    },
    {
      source: "Team Retrospectives",
      icon: "RotateCcw",
      frequency: "Bi-weekly",
      method: "Sprint retrospective meetings",
      impact: "Process improvements and team dynamics",
      actionItems: [
        "Workflow optimization",
        "Tool adoption",
        "Communication enhancement",
      ],
    },
    {
      source: "Performance Metrics",
      icon: "Activity",
      frequency: "Continuous",
      method: "Automated monitoring and alerts",
      impact: "Technical performance and user experience",
      actionItems: [
        "Performance optimization",
        "Bug fixes",
        "Infrastructure scaling",
      ],
    },
    {
      source: "Industry Trends",
      icon: "TrendingUp",
      frequency: "Monthly",
      method: "Research and community engagement",
      impact: "Technology adoption and competitive advantage",
      actionItems: [
        "Technology evaluation",
        "Skill development",
        "Process modernization",
      ],
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Continuous Improvement Framework
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Systematic approach to learning, adapting, and evolving our
            processes to deliver better results and stay ahead of industry
            trends.
          </p>
        </div>

        {/* Improvement Cycle */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
            PDCA Improvement Cycle
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {improvementCycle?.map((phase, index) => (
              <div key={index} className="relative group">
                {/* Connection Arrow */}
                {index < improvementCycle?.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-6 z-10">
                    <Icon
                      name="ArrowRight"
                      size={20}
                      className="text-primary"
                    />
                  </div>
                )}

                <div className="bg-card border border-border rounded-xl p-6 h-full transition-natural hover:shadow-medium group-hover:border-primary/20">
                  <div className="text-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-spring-green rounded-full flex items-center justify-center mx-auto mb-3 shadow-soft">
                      <Icon
                        name={phase?.icon}
                        size={24}
                        className="text-white"
                      />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground">
                      {phase?.phase}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {phase?.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h5 className="text-sm font-medium text-foreground">
                      Key Activities:
                    </h5>
                    <ul className="space-y-2">
                      {phase?.activities?.map((activity, actIndex) => (
                        <li
                          key={actIndex}
                          className="flex items-start space-x-2"
                        >
                          <Icon
                            name="CheckCircle"
                            size={12}
                            className="text-success mt-1 flex-shrink-0"
                          />
                          <span className="text-xs text-muted-foreground">
                            {activity}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-border">
                      <h6 className="text-xs font-medium text-foreground mb-2">
                        Tools Used:
                      </h6>
                      <div className="flex flex-wrap gap-1">
                        {phase?.tools?.map((tool, toolIndex) => (
                          <span
                            key={toolIndex}
                            className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded border border-border"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Initiatives */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
            Learning & Development Initiatives
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {learningInitiatives?.map((initiative, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon
                        name={initiative?.icon}
                        size={20}
                        className="text-primary"
                      />
                    </div>
                    <h4 className="font-semibold text-foreground">
                      {initiative?.title}
                    </h4>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {initiative?.frequency}
                  </span>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {initiative?.description}
                </p>

                <div>
                  <h5 className="text-sm font-medium text-foreground mb-2">
                    Recent Examples:
                  </h5>
                  <ul className="space-y-1">
                    {initiative?.examples?.map((example, exampleIndex) => (
                      <li
                        key={exampleIndex}
                        className="flex items-start space-x-2"
                      >
                        <Icon
                          name="ArrowRight"
                          size={12}
                          className="text-primary mt-1 flex-shrink-0"
                        />
                        <span className="text-xs text-muted-foreground">
                          {example}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback Loops */}
        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
            Feedback Loops & Action Items
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {feedbackLoops?.map((feedback, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center">
                      <Icon
                        name={feedback?.icon}
                        size={20}
                        className="text-forest-green"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {feedback?.source}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {feedback?.method}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full">
                    {feedback?.frequency}
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-foreground">
                      Impact Area:
                    </span>
                    <p className="text-sm text-muted-foreground mt-1">
                      {feedback?.impact}
                    </p>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-foreground">
                      Typical Actions:
                    </span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {feedback?.actionItems?.map((action, actionIndex) => (
                        <span
                          key={actionIndex}
                          className="px-2 py-1 bg-success/10 text-success text-xs rounded border border-success/20"
                        >
                          {action}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-card border border-border rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-2xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">
                Process Adherence
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-success mb-2">24hrs</div>
              <div className="text-sm text-muted-foreground">
                Avg. Feedback Response
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-warning mb-2">12+</div>
              <div className="text-sm text-muted-foreground">
                Improvements/Quarter
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-coral-accent mb-2">
                100%
              </div>
              <div className="text-sm text-muted-foreground">
                Team Participation
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContinuousImprovement;
