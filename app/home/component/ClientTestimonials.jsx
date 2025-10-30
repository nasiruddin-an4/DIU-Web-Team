import React, { useState, useEffect } from "react";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";

const ClientTestimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Jennifer Martinez",
      role: "CEO, TechStart Solutions",
      company: "TechStart Solutions",
      avatar: "https://images.unsplash.com/photo-1734456611474-13245d164868",
      avatarAlt:
        "Professional headshot of Hispanic woman with long dark hair in navy business suit smiling confidently",
      rating: 5,
      testimonial: `Working with Daffodil Web Team transformed our entire digital presence. Their transparent process kept us informed at every step, and the final e-commerce platform exceeded our expectations. The team's collaborative approach made us feel like true partners in the development process.`,
      project: "E-Commerce Platform Redesign",
      results: [
        "300% increase in conversion rate",
        "50% faster page load times",
        "Seamless mobile experience",
      ],
      date: "October 2024",
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      role: "CTO, MedTech Innovations",
      company: "MedTech Innovations",
      avatar: "https://images.unsplash.com/photo-1558356811-8e77884f44d3",
      avatarAlt:
        "Professional headshot of Asian man with glasses wearing white medical coat in clinical setting",
      rating: 5,
      testimonial: `The healthcare dashboard they built for us is exceptional. The team understood our complex requirements and delivered a solution that our medical staff loves using. Their attention to security and compliance was particularly impressive.`,
      project: "Healthcare Analytics Dashboard",
      results: [
        "40% improvement in data analysis efficiency",
        "HIPAA compliant architecture",
        "Real-time patient monitoring",
      ],
      date: "September 2024",
    },
    {
      id: 3,
      name: "Sarah Thompson",
      role: "Product Manager, FinanceFlow Corp",
      company: "FinanceFlow Corp",
      avatar: "https://images.unsplash.com/photo-1616646467132-393760d9a407",
      avatarAlt:
        "Professional headshot of blonde woman in gray blazer with warm smile in modern office environment",
      rating: 5,
      testimonial: `From day one, the Daffodil team demonstrated professionalism and expertise. They didn't just build our mobile banking app - they helped us reimagine the entire user experience. The collaborative workshops were invaluable.`,
      project: "Mobile Banking Application",
      results: [
        "4.8 star app store rating",
        "Zero security incidents",
        "95% user retention rate",
      ],
      date: "August 2024",
    },
    {
      id: 4,
      name: "Robert Kim",
      role: "Founder, GreenTech Startup",
      company: "GreenTech Startup",
      avatar: "https://images.unsplash.com/photo-1660221909243-77b638807872",
      avatarAlt:
        "Professional headshot of Asian man with beard in casual blue shirt with confident expression",
      rating: 5,
      testimonial: `As a startup, we needed a development partner who could grow with us. Daffodil Web Team provided exactly that - scalable solutions, transparent pricing, and ongoing support that has been crucial to our success.`,
      project: "Sustainability Platform",
      results: [
        "Scalable cloud architecture",
        "API-first design",
        "Multi-tenant SaaS platform",
      ],
      date: "July 2024",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) =>
        prev === testimonials?.length - 1 ? 0 : prev + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [testimonials?.length]);

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Icon
        key={index}
        name="Star"
        size={16}
        className={index < rating ? "text-daffodil fill-current" : "text-muted"}
      />
    ));
  };

  return (
    <section className="py-16 bg-gradient-to-br from-muted/30 to-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Client Success Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real feedback from real clients who've experienced our collaborative
            approach and transparent development process firsthand.
          </p>
        </div>

        {/* Main Testimonial Display */}
        <div className="relative">
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-soft">
            <div className="p-8 lg:p-12">
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                {/* Client Info */}
                <div className="lg:col-span-1 text-center lg:text-left">
                  <div className="relative inline-block mb-6">
                    <Image
                      src={testimonials?.[currentTestimonial]?.avatar}
                      alt={testimonials?.[currentTestimonial]?.avatarAlt}
                      className="w-24 h-24 rounded-full object-cover mx-auto lg:mx-0 shadow-medium"
                    />

                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-forest-green rounded-full flex items-center justify-center">
                      <Icon name="Quote" size={16} className="text-white" />
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <h3 className="text-xl font-bold text-foreground">
                      {testimonials?.[currentTestimonial]?.name}
                    </h3>
                    <p className="text-primary font-medium">
                      {testimonials?.[currentTestimonial]?.role}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials?.[currentTestimonial]?.company}
                    </p>
                  </div>

                  <div className="flex justify-center lg:justify-start space-x-1 mb-4">
                    {renderStars(testimonials?.[currentTestimonial]?.rating)}
                  </div>

                  <div className="text-sm text-muted-foreground">
                    <div className="flex items-center justify-center lg:justify-start space-x-2">
                      <Icon name="Calendar" size={14} />
                      <span>{testimonials?.[currentTestimonial]?.date}</span>
                    </div>
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="lg:col-span-2 space-y-6">
                  <blockquote className="text-lg text-foreground leading-relaxed italic">
                    "{testimonials?.[currentTestimonial]?.testimonial}"
                  </blockquote>

                  <div className="bg-muted/50 rounded-lg p-6">
                    <h4 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                      <Icon
                        name="Briefcase"
                        size={16}
                        className="text-primary"
                      />
                      <span>
                        Project: {testimonials?.[currentTestimonial]?.project}
                      </span>
                    </h4>

                    <div className="space-y-2">
                      <h5 className="text-sm font-medium text-foreground">
                        Key Results:
                      </h5>
                      <ul className="space-y-1">
                        {testimonials?.[currentTestimonial]?.results?.map(
                          (result, index) => (
                            <li
                              key={index}
                              className="flex items-center space-x-2 text-sm text-muted-foreground"
                            >
                              <Icon
                                name="TrendingUp"
                                size={12}
                                className="text-spring-green"
                              />
                              <span>{result}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials?.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-natural ${
                  index === currentTestimonial
                    ? "bg-forest-green"
                    : "bg-muted hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Client Logos */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Trusted by Growing Companies
            </h3>
            <p className="text-sm text-muted-foreground">
              From startups to established businesses, we partner with
              organizations of all sizes
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            {testimonials?.map((client, index) => (
              <div key={index} className="text-center">
                <div className="bg-card border border-border rounded-lg p-6 hover:shadow-soft transition-natural">
                  <div className="text-lg font-bold text-foreground">
                    {client?.company}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {client?.role?.split(",")?.[1] || "Technology"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 bg-daffodil/10 text-forest-green px-6 py-3 rounded-lg">
            <Icon name="MessageCircle" size={16} />
            <span className="font-medium">
              Want to share your success story with us?
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientTestimonials;
