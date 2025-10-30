import React, { useState } from "react";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";

const SharedLearningInitiatives = () => {
  const [activeTab, setActiveTab] = useState("ongoing");

  const learningInitiatives = {
    ongoing: [
      {
        id: 1,
        title: "Weekly Tech Talks",
        description:
          "Every Friday, a team member presents on a new technology, tool, or technique they've been exploring.",
        frequency: "Weekly",
        participants: 8,
        nextSession: "Next.js 14 App Router Deep Dive",
        presenter: "Sarah Chen",
        date: "November 1, 2024",
        image: "https://images.unsplash.com/photo-1665659964378-cbccc8a6d429",
        imageAlt:
          "Team members gathered around a large monitor during a technical presentation with code on screen",
        impact: "95% team adoption of new tools within 30 days",
        tags: ["Knowledge Sharing", "Technical Skills", "Innovation"],
      },
      {
        id: 2,
        title: "Pair Programming Rotations",
        description:
          "Structured pairing sessions where team members work together on challenging problems and share different approaches.",
        frequency: "Bi-weekly",
        participants: 6,
        nextSession: "React Performance Optimization",
        presenter: "Marcus Rodriguez & Aisha Patel",
        date: "November 3, 2024",
        image: "https://images.unsplash.com/photo-1632910115431-682a0eb8692b",
        imageAlt:
          "Two developers sitting side by side at a desk with dual monitors collaborating on code",
        impact: "40% reduction in code review cycles",
        tags: ["Collaboration", "Code Quality", "Mentorship"],
      },
      {
        id: 3,
        title: "Open Source Fridays",
        description:
          "Dedicated time for contributing to open source projects, both individual contributions and team initiatives.",
        frequency: "Monthly",
        participants: 7,
        nextSession: "React Testing Library Contributions",
        presenter: "Team Collective",
        date: "November 8, 2024",
        image: "https://images.unsplash.com/photo-1671726805768-93b4c260766b",
        imageAlt:
          "Multiple developers working on laptops in an open collaborative workspace with GitHub repositories visible",
        impact: "12 merged PRs to major projects this year",
        tags: ["Open Source", "Community", "Skill Development"],
      },
    ],

    completed: [
      {
        id: 4,
        title: "TypeScript Migration Workshop Series",
        description:
          "6-week intensive program to migrate our entire codebase to TypeScript while upskilling the entire team.",
        duration: "6 weeks",
        participants: 8,
        completedDate: "September 2024",
        outcome: "100% TypeScript adoption across all projects",
        image: "https://images.unsplash.com/photo-1690191795384-0e4997a886a4",
        imageAlt:
          "Whiteboard covered with TypeScript code examples and team members discussing type definitions",
        impact: "60% reduction in runtime errors",
        tags: ["TypeScript", "Code Quality", "Team Training"],
        metrics: {
          "Code Coverage": "95%",
          "Type Safety": "100%",
          "Team Confidence": "4.8/5",
        },
      },
      {
        id: 5,
        title: "Design System Collaboration",
        description:
          "Cross-functional initiative where developers and designers worked together to build our comprehensive design system.",
        duration: "8 weeks",
        participants: 5,
        completedDate: "August 2024",
        outcome: "Unified design system with 50+ components",
        image: "https://images.unsplash.com/photo-1729534166079-8ee5556b0f23",
        imageAlt:
          "Designer and developer collaborating over Figma designs and component library on multiple screens",
        impact: "50% faster UI development",
        tags: ["Design Systems", "Collaboration", "UI/UX"],
        metrics: {
          "Component Reusability": "85%",
          "Design Consistency": "98%",
          "Development Speed": "+50%",
        },
      },
      {
        id: 6,
        title: "Performance Optimization Bootcamp",
        description:
          "Intensive 4-week program focused on web performance, Core Web Vitals, and optimization techniques.",
        duration: "4 weeks",
        participants: 7,
        completedDate: "July 2024",
        outcome: "All projects achieving 90+ Lighthouse scores",
        image: "https://images.unsplash.com/photo-1593438002985-ce805be04da9",
        imageAlt:
          "Team analyzing website performance metrics and Lighthouse scores on large dashboard displays",
        impact: "Average 40% improvement in page load times",
        tags: ["Performance", "Web Vitals", "Optimization"],
        metrics: {
          "Lighthouse Score": "92/100",
          "Load Time Improvement": "40%",
          "User Satisfaction": "4.9/5",
        },
      },
    ],
  };

  const upcomingEvents = [
    {
      id: 1,
      title: "AI Integration Workshop",
      date: "November 15, 2024",
      type: "Workshop",
      duration: "2 days",
      description:
        "Exploring practical AI integration in web development workflows",
    },
    {
      id: 2,
      title: "Accessibility Audit Sprint",
      date: "November 22, 2024",
      type: "Sprint",
      duration: "1 week",
      description:
        "Comprehensive accessibility review and improvement across all projects",
    },
    {
      id: 3,
      title: "Team Retrospective & Planning",
      date: "December 1, 2024",
      type: "Planning",
      duration: "Half day",
      description:
        "Quarterly review and planning for Q1 2025 learning initiatives",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center">
              <Icon name="BookOpen" size={20} className="text-forest-green" />
            </div>
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              Learning Together
            </span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Shared Learning Initiatives
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We believe that learning is most effective when it's collaborative.
            Our structured learning initiatives ensure everyone grows together
            while contributing to collective expertise.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-card border border-border rounded-lg p-1">
            <button
              onClick={() => setActiveTab("ongoing")}
              className={`px-6 py-3 rounded-md font-medium transition-natural ${
                activeTab === "ongoing"
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Ongoing Programs
            </button>
            <button
              onClick={() => setActiveTab("completed")}
              className={`px-6 py-3 rounded-md font-medium transition-natural ${
                activeTab === "completed"
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Completed Initiatives
            </button>
          </div>
        </div>

        {/* Learning Initiatives Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {learningInitiatives?.[activeTab]?.map((initiative) => (
            <div
              key={initiative?.id}
              className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-large transition-natural animate-grow"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={initiative?.image}
                  alt={initiative?.imageAlt}
                  className="w-full h-full object-cover"
                />

                <div className="absolute top-4 left-4">
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {activeTab === "ongoing"
                      ? initiative?.frequency
                      : "Completed"}
                  </span>
                </div>
                <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg p-2">
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={14} className="text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      {initiative?.participants}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {initiative?.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {initiative?.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {initiative?.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Session Info or Metrics */}
                {activeTab === "ongoing" ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        Next Session:
                      </span>
                      <span className="font-medium text-foreground">
                        {initiative?.date}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Topic:</span>
                      <span className="font-medium text-foreground">
                        {initiative?.nextSession}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Presenter:</span>
                      <span className="font-medium text-foreground">
                        {initiative?.presenter}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="font-medium text-foreground">
                        {initiative?.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Completed:</span>
                      <span className="font-medium text-foreground">
                        {initiative?.completedDate}
                      </span>
                    </div>
                    {initiative?.metrics && (
                      <div className="pt-2 border-t border-border">
                        <div className="text-xs text-muted-foreground mb-2">
                          Key Metrics:
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {Object.entries(initiative?.metrics)?.map(
                            ([key, value]) => (
                              <div key={key} className="text-center">
                                <div className="text-sm font-semibold text-primary">
                                  {value}
                                </div>
                                <div className="text-xs text-muted-foreground">
                                  {key}
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Impact */}
                <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-2 mb-1">
                    <Icon
                      name="TrendingUp"
                      size={14}
                      className="text-success"
                    />
                    <span className="text-xs font-medium text-foreground">
                      Impact
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {initiative?.impact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upcoming Events */}
        <div className="bg-card border border-border rounded-xl p-8">
          <div className="flex items-center space-x-3 mb-6">
            <Icon name="Calendar" size={24} className="text-primary" />
            <h3 className="text-2xl font-semibold text-foreground">
              Upcoming Learning Events
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {upcomingEvents?.map((event) => (
              <div
                key={event?.id}
                className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-natural"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground mb-1">
                      {event?.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {event?.description}
                    </p>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded ml-2">
                    {event?.type}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Icon name="Clock" size={14} />
                    <span>{event?.duration}</span>
                  </div>
                  <span className="font-medium text-foreground">
                    {event?.date}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-8">
            <button className="flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-natural mx-auto">
              <Icon name="Plus" size={18} />
              <span>Propose Learning Initiative</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SharedLearningInitiatives;
