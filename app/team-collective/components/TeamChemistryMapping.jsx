import React, { useState } from "react";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";

const TeamChemistryMapping = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Full-Stack Lead",
      avatar: "https://images.unsplash.com/photo-1668049221564-862149a48e10",
      avatarAlt:
        "Professional headshot of Asian woman with shoulder-length black hair in navy blazer smiling at camera",
      expertise: ["React", "Node.js", "System Architecture"],
      personality: "Strategic Thinker",
      workingStyle: "Methodical & Collaborative",
      connections: [2, 3, 5],
      strengths: ["Technical Leadership", "Problem Solving", "Mentoring"],
      collaborationStyle:
        "Leads by example, excellent at breaking down complex problems",
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Frontend Specialist",
      avatar: "https://images.unsplash.com/photo-1518582941457-194a5c9d44f6",
      avatarAlt:
        "Professional headshot of Hispanic man with short dark hair and beard in light blue shirt",
      expertise: ["React", "TypeScript", "UI/UX"],
      personality: "Creative Problem Solver",
      workingStyle: "Iterative & User-Focused",
      connections: [1, 4, 6],
      strengths: ["User Experience", "Visual Design", "Rapid Prototyping"],
      collaborationStyle:
        "Brings creative energy, excellent at translating ideas into interfaces",
    },
    {
      id: 3,
      name: "Aisha Patel",
      role: "Backend Engineer",
      avatar: "https://images.unsplash.com/photo-1507532459814-b32f63cf4497",
      avatarAlt:
        "Professional headshot of South Asian woman with long dark hair in white blouse smiling warmly",
      expertise: ["Python", "PostgreSQL", "API Design"],
      personality: "Detail-Oriented Perfectionist",
      workingStyle: "Thorough & Quality-Focused",
      connections: [1, 7, 8],
      strengths: [
        "Database Design",
        "Performance Optimization",
        "Code Quality",
      ],
      collaborationStyle:
        "Ensures robust foundations, great at anticipating edge cases",
    },
    {
      id: 4,
      name: "David Kim",
      role: "DevOps Engineer",
      avatar: "https://images.unsplash.com/photo-1714974528959-d082e5053d9d",
      avatarAlt:
        "Professional headshot of Korean man with glasses and short black hair in dark suit jacket",
      expertise: ["AWS", "Docker", "CI/CD"],
      personality: "Systematic Optimizer",
      workingStyle: "Automation-First & Reliable",
      connections: [2, 5, 7],
      strengths: ["Infrastructure", "Automation", "Security"],
      collaborationStyle:
        "Streamlines processes, excellent at making complex deployments simple",
    },
    {
      id: 5,
      name: "Emma Thompson",
      role: "Product Designer",
      avatar: "https://images.unsplash.com/photo-1654727169791-7f46d0dfc1a3",
      avatarAlt:
        "Professional headshot of Caucasian woman with blonde hair in black blazer with friendly smile",
      expertise: ["Figma", "User Research", "Design Systems"],
      personality: "Empathetic Innovator",
      workingStyle: "User-Centered & Collaborative",
      connections: [1, 4, 6],
      strengths: [
        "User Research",
        "Design Systems",
        "Stakeholder Communication",
      ],
      collaborationStyle:
        "Bridges user needs with technical possibilities, great facilitator",
    },
    {
      id: 6,
      name: "James Wilson",
      role: "Mobile Developer",
      avatar: "https://images.unsplash.com/photo-1688247428578-3a2946ff9fdf",
      avatarAlt:
        "Professional headshot of Caucasian man with brown hair and beard in casual button-up shirt",
      expertise: ["React Native", "iOS", "Android"],
      personality: "Adaptable Innovator",
      workingStyle: "Cross-Platform & Efficient",
      connections: [2, 5, 8],
      strengths: ["Mobile UX", "Performance", "Cross-Platform Development"],
      collaborationStyle:
        "Adapts quickly to new requirements, excellent at mobile-first thinking",
    },
    {
      id: 7,
      name: "Priya Sharma",
      role: "QA Engineer",
      avatar: "https://images.unsplash.com/photo-1648466982925-65dac4ed0814",
      avatarAlt:
        "Professional headshot of South Asian woman with long dark hair in professional attire with confident smile",
      expertise: ["Test Automation", "Quality Assurance", "Bug Tracking"],
      personality: "Meticulous Guardian",
      workingStyle: "Preventive & Thorough",
      connections: [3, 4, 8],
      strengths: ["Quality Assurance", "Test Strategy", "Risk Assessment"],
      collaborationStyle:
        "Prevents issues before they happen, excellent at quality advocacy",
    },
    {
      id: 8,
      name: "Alex Chen",
      role: "Project Coordinator",
      avatar: "https://images.unsplash.com/photo-1629272039203-7d76fdaf1324",
      avatarAlt:
        "Professional headshot of Asian man with short black hair in navy suit with warm smile",
      expertise: ["Project Management", "Agile", "Stakeholder Relations"],
      personality: "Collaborative Facilitator",
      workingStyle: "Communication-First & Adaptive",
      connections: [3, 6, 7],
      strengths: ["Team Coordination", "Communication", "Process Improvement"],
      collaborationStyle:
        "Keeps everyone aligned, excellent at removing blockers and facilitating decisions",
    },
  ];

  const getConnectionLines = (memberId) => {
    const member = teamMembers?.find((m) => m?.id === memberId);
    if (!member) return [];

    return member?.connections
      ?.map((connectionId) => {
        const connectedMember = teamMembers?.find(
          (m) => m?.id === connectionId
        );
        return connectedMember;
      })
      ?.filter(Boolean);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center">
              <Icon name="Network" size={20} className="text-forest-green" />
            </div>
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              Team Chemistry
            </span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            How We Work Together
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Great teams aren't just collections of talented individuals—they're
            networks of complementary skills, working styles, and collaborative
            relationships.
          </p>
        </div>

        {/* Team Network Visualization */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Team Members Grid */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
              {teamMembers?.map((member) => (
                <div
                  key={member?.id}
                  onClick={() =>
                    setSelectedMember(
                      selectedMember === member?.id ? null : member?.id
                    )
                  }
                  className={`group cursor-pointer bg-card border rounded-xl p-4 transition-natural hover:shadow-medium ${
                    selectedMember === member?.id
                      ? "border-primary shadow-medium"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {/* Avatar */}
                  <div className="relative mb-3">
                    <Image
                      src={member?.avatar}
                      alt={member?.avatarAlt}
                      className="w-16 h-16 rounded-full object-cover mx-auto"
                    />

                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-card flex items-center justify-center">
                      <Icon name="Zap" size={12} className="text-white" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground text-sm mb-1">
                      {member?.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mb-2">
                      {member?.role}
                    </p>

                    {/* Expertise Tags */}
                    <div className="flex flex-wrap gap-1 justify-center">
                      {member?.expertise?.slice(0, 2)?.map((skill, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Connection Indicator */}
                  <div className="mt-3 flex justify-center">
                    <div className="flex -space-x-1">
                      {member?.connections
                        ?.slice(0, 3)
                        ?.map((connectionId, index) => (
                          <div
                            key={index}
                            className="w-4 h-4 bg-spring-green rounded-full border border-card"
                          ></div>
                        ))}
                      {member?.connections?.length > 3 && (
                        <div className="w-4 h-4 bg-muted rounded-full border border-card flex items-center justify-center">
                          <span className="text-xs text-muted-foreground">
                            +
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Collaboration Insights */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center space-x-2">
                <Icon name="Lightbulb" size={20} />
                <span>Collaboration Insights</span>
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="Users" size={16} className="text-success" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">
                        Cross-Functional Pairs
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Every team member regularly collaborates with at least 3
                        others, ensuring knowledge sharing and reducing silos.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name="Zap" size={16} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">
                        Complementary Skills
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Our team composition ensures that every project has the
                        right mix of technical, design, and coordination
                        expertise.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-daffodil/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon
                        name="RefreshCw"
                        size={16}
                        className="text-amber-600"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">
                        Adaptive Partnerships
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Team pairings shift based on project needs, allowing
                        everyone to learn from different perspectives and
                        approaches.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-coral-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon
                        name="Heart"
                        size={16}
                        className="text-coral-accent"
                      />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">
                        Mutual Support
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Strong interpersonal relationships create a foundation
                        of trust that enables honest feedback and collaborative
                        problem-solving.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Member Details */}
          <div className="space-y-6">
            {selectedMember ? (
              <>
                {(() => {
                  const member = teamMembers?.find(
                    (m) => m?.id === selectedMember
                  );
                  return (
                    <>
                      {/* Member Profile */}
                      <div className="bg-card border border-border rounded-xl p-6">
                        <div className="text-center mb-4">
                          <Image
                            src={member?.avatar}
                            alt={member?.avatarAlt}
                            className="w-20 h-20 rounded-full object-cover mx-auto mb-3"
                          />

                          <h3 className="text-xl font-semibold text-foreground">
                            {member?.name}
                          </h3>
                          <p className="text-primary font-medium">
                            {member?.role}
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <h4 className="font-medium text-foreground mb-2">
                              Personality
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {member?.personality}
                            </p>
                          </div>

                          <div>
                            <h4 className="font-medium text-foreground mb-2">
                              Working Style
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {member?.workingStyle}
                            </p>
                          </div>

                          <div>
                            <h4 className="font-medium text-foreground mb-2">
                              Collaboration Style
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {member?.collaborationStyle}
                            </p>
                          </div>
                        </div>
                      </div>
                      {/* Strengths */}
                      <div className="bg-card border border-border rounded-xl p-6">
                        <h4 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
                          <Icon name="Star" size={18} />
                          <span>Key Strengths</span>
                        </h4>
                        <div className="space-y-2">
                          {member?.strengths?.map((strength, index) => (
                            <div
                              key={index}
                              className="flex items-center space-x-2"
                            >
                              <Icon
                                name="Check"
                                size={14}
                                className="text-success"
                              />
                              <span className="text-sm text-muted-foreground">
                                {strength}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Connections */}
                      <div className="bg-card border border-border rounded-xl p-6">
                        <h4 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
                          <Icon name="Link" size={18} />
                          <span>Close Collaborators</span>
                        </h4>
                        <div className="space-y-3">
                          {getConnectionLines(selectedMember)?.map(
                            (connection) => (
                              <div
                                key={connection?.id}
                                className="flex items-center space-x-3"
                              >
                                <Image
                                  src={connection?.avatar}
                                  alt={connection?.avatarAlt}
                                  className="w-8 h-8 rounded-full object-cover"
                                />

                                <div>
                                  <div className="text-sm font-medium text-foreground">
                                    {connection?.name}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    {connection?.role}
                                  </div>
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </>
            ) : (
              <div className="bg-card border border-border rounded-xl p-8 text-center">
                <Icon
                  name="MousePointer"
                  size={48}
                  className="text-muted-foreground mx-auto mb-4"
                />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Explore Team Connections
                </h3>
                <p className="text-muted-foreground">
                  Click on any team member to see their collaboration style,
                  strengths, and working relationships.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamChemistryMapping;
