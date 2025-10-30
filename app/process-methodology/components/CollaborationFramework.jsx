import React from "react";
import Icon from "../../../components/AppIcon";

const CollaborationFramework = () => {
  const communicationChannels = [
    {
      id: 1,
      channel: "Daily Standups",
      frequency: "Daily",
      duration: "15 min",
      icon: "Users",
      participants: ["Development Team", "Project Manager", "Product Owner"],
      purpose:
        "Progress updates, blocker identification, and daily goal alignment",
      tools: ["Slack", "Zoom", "Jira"],
    },
    {
      id: 2,
      channel: "Sprint Planning",
      frequency: "Bi-weekly",
      duration: "2 hours",
      icon: "Calendar",
      participants: ["Full Team", "Stakeholders", "Client Representatives"],
      purpose: "Sprint goal setting, task estimation, and capacity planning",
      tools: ["Jira", "Figma", "Miro"],
    },
    {
      id: 3,
      channel: "Client Reviews",
      frequency: "Weekly",
      duration: "1 hour",
      icon: "Presentation",
      participants: ["Client Team", "Project Lead", "Designer"],
      purpose:
        "Progress demonstration, feedback collection, and requirement clarification",
      tools: ["Zoom", "Loom", "Figma"],
    },
    {
      id: 4,
      channel: "Retrospectives",
      frequency: "Bi-weekly",
      duration: "1 hour",
      icon: "RotateCcw",
      participants: ["Development Team", "Project Manager"],
      purpose: "Process improvement, lesson learned, and team optimization",
      tools: ["Miro", "Slack", "Notion"],
    },
  ];

  const decisionFramework = [
    {
      type: "Technical Decisions",
      icon: "Code",
      process: "Architecture Review Board",
      stakeholders: ["Tech Lead", "Senior Developers", "DevOps Engineer"],
      criteria: ["Scalability", "Maintainability", "Performance", "Security"],
      documentation: "Technical Decision Records (TDRs)",
    },
    {
      type: "Design Decisions",
      icon: "Palette",
      process: "Design Review Sessions",
      stakeholders: ["UX Designer", "Product Owner", "Client"],
      criteria: [
        "User Experience",
        "Brand Alignment",
        "Accessibility",
        "Feasibility",
      ],
      documentation: "Design System Updates",
    },
    {
      type: "Project Decisions",
      icon: "Target",
      process: "Stakeholder Consensus",
      stakeholders: ["Project Manager", "Client", "Team Lead"],
      criteria: ["Business Impact", "Timeline", "Budget", "Risk Assessment"],
      documentation: "Project Change Logs",
    },
  ];

  const knowledgeSharing = [
    {
      activity: "Code Reviews",
      description: "Peer learning through systematic code examination",
      frequency: "Continuous",
      impact: "Knowledge transfer and quality improvement",
    },
    {
      activity: "Tech Talks",
      description:
        "Internal presentations on new technologies and best practices",
      frequency: "Monthly",
      impact: "Team skill development and innovation",
    },
    {
      activity: "Documentation",
      description: "Comprehensive project and process documentation",
      frequency: "Ongoing",
      impact: "Knowledge preservation and onboarding efficiency",
    },
    {
      activity: "Pair Programming",
      description: "Collaborative coding sessions for complex features",
      frequency: "As needed",
      impact: "Real-time knowledge sharing and problem solving",
    },
  ];

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Collaboration Framework
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Structured communication protocols and decision-making processes
            that ensure transparent, efficient, and inclusive team
            collaboration.
          </p>
        </div>

        {/* Communication Channels */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
            Communication Protocols
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {communicationChannels?.map((channel) => (
              <div
                key={channel?.id}
                className="bg-card border border-border rounded-lg p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon
                        name={channel?.icon}
                        size={20}
                        className="text-primary"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {channel?.channel}
                      </h4>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>{channel?.frequency}</span>
                        <span>•</span>
                        <span>{channel?.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground mb-4">
                  {channel?.purpose}
                </p>

                <div className="space-y-3">
                  <div>
                    <span className="text-xs font-medium text-foreground">
                      Participants:
                    </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {channel?.participants?.map((participant, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded border border-border"
                        >
                          {participant}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-medium text-foreground">
                      Tools:
                    </span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {channel?.tools?.map((tool, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded border border-primary/20"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decision Making Framework */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
            Decision Making Framework
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {decisionFramework?.map((framework, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-spring-green rounded-lg flex items-center justify-center">
                    <Icon
                      name={framework?.icon}
                      size={20}
                      className="text-white"
                    />
                  </div>
                  <h4 className="font-semibold text-foreground">
                    {framework?.type}
                  </h4>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-sm font-medium text-foreground">
                      Process:
                    </span>
                    <p className="text-sm text-muted-foreground mt-1">
                      {framework?.process}
                    </p>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-foreground">
                      Key Stakeholders:
                    </span>
                    <ul className="mt-2 space-y-1">
                      {framework?.stakeholders?.map(
                        (stakeholder, stakeholderIndex) => (
                          <li
                            key={stakeholderIndex}
                            className="flex items-center space-x-2"
                          >
                            <Icon
                              name="User"
                              size={12}
                              className="text-primary"
                            />
                            <span className="text-sm text-muted-foreground">
                              {stakeholder}
                            </span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div>
                    <span className="text-sm font-medium text-foreground">
                      Evaluation Criteria:
                    </span>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {framework?.criteria?.map((criterion, criterionIndex) => (
                        <span
                          key={criterionIndex}
                          className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded border border-border"
                        >
                          {criterion}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="flex items-center space-x-2">
                      <Icon
                        name="FileText"
                        size={14}
                        className="text-primary"
                      />
                      <span className="text-xs text-muted-foreground">
                        {framework?.documentation}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Knowledge Sharing */}
        <div>
          <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
            Knowledge Sharing Practices
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {knowledgeSharing?.map((practice, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-lg p-6"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-foreground">
                    {practice?.activity}
                  </h4>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {practice?.frequency}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {practice?.description}
                </p>
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" size={14} className="text-success" />
                  <span className="text-sm text-muted-foreground">
                    {practice?.impact}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollaborationFramework;
