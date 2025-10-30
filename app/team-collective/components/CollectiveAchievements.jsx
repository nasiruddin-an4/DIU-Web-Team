import React, { useState } from "react";
import Icon from "../../../components/AppIcon";

const CollectiveAchievements = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const achievements = [
    {
      id: 1,
      title: "Industry Recognition for Transparency",
      category: "awards",
      date: "October 2024",
      description:
        "Featured in TechCrunch as 'Development Team of the Year' for our innovative transparent development approach.",
      impact: "Increased client inquiries by 300%",
      icon: "Award",
      color: "from-yellow-500 to-amber-600",
      metrics: {
        "Media Mentions": "15+",
        "Industry Reach": "50K+",
        "New Partnerships": "8",
      },
    },
    {
      id: 2,
      title: "Zero Critical Bugs in Production",
      category: "quality",
      date: "Q3 2024",
      description:
        "Achieved 6 months of zero critical production bugs across all active projects through collaborative quality practices.",
      impact: "99.9% uptime across all client projects",
      icon: "Shield",
      color: "from-green-500 to-emerald-600",
      metrics: {
        Uptime: "99.9%",
        "Bug Resolution": "< 2 hours",
        "Client Satisfaction": "4.9/5",
      },
    },
    {
      id: 3,
      title: "Open Source Contributions Milestone",
      category: "community",
      date: "September 2024",
      description:
        "Collectively contributed 500+ commits to major open source projects, with 3 team members becoming maintainers.",
      impact: "Enhanced team reputation and skill development",
      icon: "GitBranch",
      color: "from-blue-500 to-indigo-600",
      metrics: {
        Commits: "500+",
        Projects: "25",
        Maintainers: "3",
      },
    },
    {
      id: 4,
      title: "Client Retention Rate Achievement",
      category: "business",
      date: "August 2024",
      description:
        "Achieved 95% client retention rate with average project satisfaction score of 4.8/5 through collaborative approach.",
      impact: "Sustainable business growth and referrals",
      icon: "Heart",
      color: "from-pink-500 to-rose-600",
      metrics: {
        "Retention Rate": "95%",
        Satisfaction: "4.8/5",
        Referrals: "40%",
      },
    },
    {
      id: 5,
      title: "Team Knowledge Base Launch",
      category: "innovation",
      date: "July 2024",
      description:
        "Launched comprehensive public knowledge base documenting our processes, learnings, and best practices.",
      impact: "Helped 1000+ developers worldwide",
      icon: "BookOpen",
      color: "from-purple-500 to-violet-600",
      metrics: {
        Articles: "150+",
        "Monthly Visitors": "10K+",
        "Community Feedback": "4.7/5",
      },
    },
    {
      id: 6,
      title: "Carbon Neutral Development Practices",
      category: "sustainability",
      date: "June 2024",
      description:
        "Implemented green coding practices and achieved carbon neutral development through optimized workflows and remote collaboration.",
      impact: "50% reduction in digital carbon footprint",
      icon: "Leaf",
      color: "from-green-400 to-teal-500",
      metrics: {
        "Carbon Reduction": "50%",
        "Energy Efficiency": "+40%",
        "Green Practices": "100%",
      },
    },
    {
      id: 7,
      title: "Mentorship Program Success",
      category: "growth",
      date: "May 2024",
      description:
        "Successfully mentored 12 junior developers through our structured peer mentorship program with 100% job placement rate.",
      impact: "Strengthened developer community",
      icon: "Users",
      color: "from-orange-500 to-red-500",
      metrics: {
        Mentees: "12",
        "Placement Rate": "100%",
        "Skill Improvement": "85%",
      },
    },
    {
      id: 8,
      title: "Performance Optimization Leadership",
      category: "technical",
      date: "April 2024",
      description:
        "Led industry initiative for web performance standards, with our optimization techniques adopted by 50+ development teams.",
      impact: "Industry-wide performance improvements",
      icon: "Zap",
      color: "from-cyan-500 to-blue-500",
      metrics: {
        "Teams Adopting": "50+",
        "Performance Gain": "40%",
        "Standards Created": "5",
      },
    },
  ];

  const categories = [
    { id: "all", name: "All Achievements", icon: "Star" },
    { id: "awards", name: "Awards & Recognition", icon: "Award" },
    { id: "quality", name: "Quality Excellence", icon: "Shield" },
    { id: "community", name: "Community Impact", icon: "Users" },
    { id: "business", name: "Business Success", icon: "TrendingUp" },
    { id: "innovation", name: "Innovation", icon: "Lightbulb" },
    { id: "sustainability", name: "Sustainability", icon: "Leaf" },
    { id: "growth", name: "Team Growth", icon: "ArrowUp" },
    { id: "technical", name: "Technical Leadership", icon: "Code" },
  ];

  const filteredAchievements =
    selectedCategory === "all"
      ? achievements
      : achievements?.filter(
          (achievement) => achievement?.category === selectedCategory
        );

  const totalMetrics = {
    projects: 50,
    clients: 35,
    satisfaction: 4.8,
    retention: 95,
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center">
              <Icon name="Trophy" size={20} className="text-forest-green" />
            </div>
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              Our Achievements
            </span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Collective Achievements & Impact
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Success isn't just about individual accomplishments—it's about what
            we achieve together and the positive impact we create for our
            clients, community, and industry.
          </p>
        </div>

        {/* Overall Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Icon name="FolderOpen" size={24} className="text-primary" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {totalMetrics?.projects}+
            </div>
            <div className="text-sm text-muted-foreground">
              Projects Delivered
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Icon name="Users" size={24} className="text-success" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {totalMetrics?.clients}+
            </div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-daffodil/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Icon name="Star" size={24} className="text-amber-600" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {totalMetrics?.satisfaction}/5
            </div>
            <div className="text-sm text-muted-foreground">
              Avg. Satisfaction
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-coral-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Icon name="RefreshCw" size={24} className="text-coral-accent" />
            </div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {totalMetrics?.retention}%
            </div>
            <div className="text-sm text-muted-foreground">
              Client Retention
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setSelectedCategory(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-natural ${
                selectedCategory === category?.id
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : "bg-card border border-border text-foreground hover:bg-muted"
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span className="hidden sm:inline">{category?.name}</span>
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAchievements?.map((achievement) => (
            <div
              key={achievement?.id}
              className="group bg-card border border-border rounded-xl p-6 hover:shadow-large transition-natural animate-grow"
            >
              {/* Header */}
              <div className="flex items-start space-x-4 mb-4">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${achievement?.color} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-natural`}
                >
                  <Icon
                    name={achievement?.icon}
                    size={24}
                    className="text-white"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-natural">
                    {achievement?.title}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <Icon
                      name="Calendar"
                      size={14}
                      className="text-muted-foreground"
                    />
                    <span className="text-sm text-muted-foreground">
                      {achievement?.date}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {achievement?.description}
              </p>

              {/* Impact */}
              <div className="mb-4 p-3 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-2 mb-1">
                  <Icon name="TrendingUp" size={14} className="text-success" />
                  <span className="text-xs font-medium text-foreground">
                    Impact
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {achievement?.impact}
                </p>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-3">
                {Object.entries(achievement?.metrics)?.map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-sm font-semibold text-primary">
                      {value}
                    </div>
                    <div className="text-xs text-muted-foreground">{key}</div>
                  </div>
                ))}
              </div>

              {/* Hover Effect */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-natural">
                <div className="flex items-center text-primary text-sm font-medium">
                  <span>View detailed case study</span>
                  <Icon name="ArrowRight" size={16} className="ml-2" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-card border border-border rounded-xl p-8 max-w-2xl mx-auto">
            <Icon
              name="Target"
              size={48}
              className="text-primary mx-auto mb-4"
            />
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Ready to Achieve Together?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our track record speaks for itself, but we're always looking for
              new challenges and opportunities to create meaningful impact
              through collaborative development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-natural">
                <Icon name="MessageCircle" size={18} />
                <span>Start Your Project</span>
              </button>
              <button className="flex items-center justify-center space-x-2 border border-border text-foreground px-6 py-3 rounded-lg font-medium hover:bg-muted transition-natural">
                <Icon name="FileText" size={18} />
                <span>View Case Studies</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollectiveAchievements;
