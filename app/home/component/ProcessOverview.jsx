import React from "react";
import { Link } from "react-router-dom";
import Icon from "../../../components/AppIcon";

const ProcessOverview = () => {
  const processSteps = [
    {
      id: 1,
      title: "Discovery & Planning",
      description:
        "We start by understanding your vision, goals, and requirements through collaborative workshops and detailed analysis.",
      icon: "Search",
      duration: "1-2 weeks",
      deliverables: [
        "Project Roadmap",
        "Technical Specifications",
        "Timeline & Milestones",
      ],
      color: "from-daffodil to-spring-green",
    },
    {
      id: 2,
      title: "Design & Architecture",
      description:
        "Creating user-centered designs and robust technical architecture that scales with your business needs.",
      icon: "Palette",
      duration: "2-3 weeks",
      deliverables: ["UI/UX Designs", "System Architecture", "Database Schema"],
      color: "from-spring-green to-forest-green",
    },
    {
      id: 3,
      title: "Development & Testing",
      description:
        "Agile development with continuous integration, automated testing, and regular client feedback loops.",
      icon: "Code",
      duration: "4-8 weeks",
      deliverables: ["Working Software", "Test Coverage", "Documentation"],
      color: "from-forest-green to-coral-accent",
    },
    {
      id: 4,
      title: "Deployment & Support",
      description:
        "Seamless deployment to production with ongoing monitoring, maintenance, and feature enhancements.",
      icon: "Rocket",
      duration: "Ongoing",
      deliverables: ["Live Application", "Monitoring Setup", "Support Plan"],
      color: "from-coral-accent to-daffodil",
    },
  ];

  const principles = [
    {
      title: "Transparency First",
      description:
        "Every decision, challenge, and solution is documented and shared with our clients.",
      icon: "Eye",
    },
    {
      title: "Collaborative Growth",
      description:
        "We believe in growing together - your success drives our continuous improvement.",
      icon: "Users",
    },
    {
      title: "Quality Assurance",
      description:
        "Rigorous testing and code review processes ensure reliable, maintainable solutions.",
      icon: "Shield",
    },
    {
      title: "Agile Methodology",
      description:
        "Flexible, iterative approach that adapts to changing requirements and feedback.",
      icon: "Zap",
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Development Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A proven methodology that combines agile development with
            transparent communication, ensuring your project succeeds from
            concept to deployment.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative mb-16">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-daffodil via-spring-green via-forest-green to-coral-accent"></div>

          <div className="grid lg:grid-cols-4 gap-8">
            {processSteps?.map((step, index) => (
              <div key={step?.id} className="relative">
                {/* Step Card */}
                <div className="bg-card border border-border rounded-xl p-6 shadow-soft hover:shadow-medium transition-natural animate-grow">
                  {/* Step Number & Icon */}
                  <div className="relative mb-6">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${step?.color} rounded-xl flex items-center justify-center mx-auto shadow-soft`}
                    >
                      <Icon
                        name={step?.icon}
                        size={24}
                        className="text-white"
                      />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-forest-green text-white rounded-full flex items-center justify-center text-sm font-bold">
                      {step?.id}
                    </div>
                  </div>

                  <div className="text-center mb-4">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {step?.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {step?.description}
                    </p>
                  </div>

                  {/* Duration */}
                  <div className="flex items-center justify-center space-x-2 mb-4 text-sm text-primary font-medium">
                    <Icon name="Clock" size={14} />
                    <span>{step?.duration}</span>
                  </div>

                  {/* Deliverables */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-foreground">
                      Key Deliverables:
                    </h4>
                    <ul className="space-y-1">
                      {step?.deliverables?.map((deliverable, idx) => (
                        <li
                          key={idx}
                          className="flex items-center space-x-2 text-sm text-muted-foreground"
                        >
                          <Icon
                            name="Check"
                            size={12}
                            className="text-spring-green"
                          />
                          <span>{deliverable}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Arrow for desktop */}
                {index < processSteps?.length - 1 && (
                  <div className="hidden lg:block absolute top-24 -right-4 z-10">
                    <div className="w-8 h-8 bg-background border border-border rounded-full flex items-center justify-center">
                      <Icon
                        name="ArrowRight"
                        size={16}
                        className="text-muted-foreground"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles */}
        <div className="bg-muted/30 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Our Core Principles
            </h3>
            <p className="text-muted-foreground">
              The values that guide every project and client relationship
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles?.map((principle, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-forest-green/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon
                    name={principle?.icon}
                    size={24}
                    className="text-forest-green"
                  />
                </div>
                <h4 className="font-semibold text-foreground mb-2">
                  {principle?.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {principle?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-forest-green to-spring-green rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Let's discuss your vision and create a roadmap for success. Our
              transparent process ensures you're involved every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/process-methodology">
                <button className="inline-flex items-center space-x-2 bg-white text-forest-green px-6 py-3 rounded-lg font-medium hover:bg-white/90 transition-natural animate-grow">
                  <Icon name="FileText" size={16} />
                  <span>Learn More About Our Process</span>
                </button>
              </Link>
              <button className="inline-flex items-center space-x-2 bg-white/10 text-white border border-white/20 px-6 py-3 rounded-lg font-medium hover:bg-white/20 transition-natural animate-grow">
                <Icon name="MessageCircle" size={16} />
                <span>Schedule a Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessOverview;
