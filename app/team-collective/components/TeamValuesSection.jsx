import React from "react";
import Icon from "../../../components/AppIcon";

const TeamValuesSection = () => {
  const values = [
    {
      id: 1,
      icon: "Eye",
      title: "Radical Transparency",
      description:
        "We believe in open communication, shared decision-making, and honest feedback. Every project milestone, challenge, and success is documented and shared.",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 2,
      icon: "BookOpen",
      title: "Continuous Learning",
      description:
        "Technology evolves rapidly, and so do we. We invest in each other's growth through knowledge sharing, mentorship, and exploring new technologies together.",
      color: "from-spring-green to-forest-green",
    },
    {
      id: 3,
      icon: "Users",
      title: "Collective Excellence",
      description:
        "Individual brilliance shines brightest when combined with team collaboration. We celebrate both personal achievements and collective victories.",
      color: "from-daffodil to-amber-500",
    },
    {
      id: 4,
      icon: "Target",
      title: "Purpose-Driven Development",
      description:
        "Every line of code serves a purpose. We focus on creating meaningful solutions that solve real problems and deliver genuine value to users.",
      color: "from-coral-accent to-red-500",
    },
    {
      id: 5,
      icon: "Compass",
      title: "Adaptive Innovation",
      description:
        "We embrace change and uncertainty as opportunities for innovation. Our flexible approach allows us to pivot and adapt while maintaining quality.",
      color: "from-purple-500 to-purple-600",
    },
    {
      id: 6,
      icon: "Heart",
      title: "Human-Centered Design",
      description:
        "Technology should serve humanity. We prioritize user experience, accessibility, and creating digital solutions that enhance people's lives.",
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center">
              <Icon name="Compass" size={20} className="text-forest-green" />
            </div>
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              Our Values
            </span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            The Principles That Guide Us
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            These aren't just words on a wall—they're the living principles that
            shape how we work, collaborate, and grow together as a team.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values?.map((value) => (
            <div
              key={value?.id}
              className="group bg-card border border-border rounded-xl p-6 hover:shadow-large transition-natural animate-grow"
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 bg-gradient-to-br ${value?.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-natural`}
              >
                <Icon name={value?.icon} size={24} className="text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-natural">
                {value?.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                {value?.description}
              </p>

              {/* Hover Effect */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-natural">
                <div className="flex items-center text-primary text-sm font-medium">
                  <span>Learn more about this value</span>
                  <Icon name="ArrowRight" size={16} className="ml-2" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-card border border-border rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Values in Action
            </h3>
            <p className="text-muted-foreground mb-6">
              Want to see how these values translate into real project outcomes?
              Explore our process documentation and project case studies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-natural">
                <Icon name="FileText" size={18} />
                <span>View Our Process</span>
              </button>
              <button className="flex items-center justify-center space-x-2 border border-border text-foreground px-6 py-3 rounded-lg font-medium hover:bg-muted transition-natural">
                <Icon name="FolderOpen" size={18} />
                <span>Browse Projects</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamValuesSection;
