import React, { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";

const TeamMemberCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Lead Frontend Developer",
      avatar: "https://images.unsplash.com/photo-1668049221607-1f2df20621cc",
      avatarAlt:
        "Professional headshot of Asian woman with shoulder-length black hair in white blouse smiling confidently",
      expertise: [
        "React",
        "TypeScript",
        "UI/UX Design",
        "Performance Optimization",
      ],
      experience: "5+ years",
      currentProject: "E-Commerce Platform Redesign",
      bio: "Passionate about creating intuitive user experiences with clean, maintainable code. Specializes in modern React patterns and accessibility.",
      github: "sarahchen-dev",
      linkedin: "sarah-chen-frontend",
    },
    {
      id: 2,
      name: "Marcus Johnson",
      role: "Full Stack Engineer",
      avatar: "https://images.unsplash.com/photo-1530531616916-f128874c4685",
      avatarAlt:
        "Professional headshot of African American man with beard wearing navy suit and confident smile",
      expertise: ["Node.js", "Python", "AWS", "Database Design"],
      experience: "7+ years",
      currentProject: "Healthcare Dashboard",
      bio: "Backend architecture enthusiast with a focus on scalable systems and clean API design. Loves solving complex data challenges.",
      github: "marcus-fullstack",
      linkedin: "marcus-johnson-engineer",
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "DevOps & Security Specialist",
      avatar: "https://images.unsplash.com/photo-1519234302787-f17b7656c7b3",
      avatarAlt:
        "Professional headshot of Hispanic woman with curly brown hair in blue blazer with warm smile",
      expertise: ["Docker", "Kubernetes", "CI/CD", "Security Auditing"],
      experience: "6+ years",
      currentProject: "Infrastructure Modernization",
      bio: "Security-first mindset with expertise in cloud infrastructure and automated deployment pipelines. Ensures our projects are robust and secure.",
      github: "elena-devops",
      linkedin: "elena-rodriguez-devops",
    },
    {
      id: 4,
      name: "David Kim",
      role: "Mobile App Developer",
      avatar: "https://images.unsplash.com/photo-1714782544721-9c82432bb32e",
      avatarAlt:
        "Professional headshot of Asian man with glasses wearing gray suit with friendly expression",
      expertise: ["React Native", "Flutter", "iOS", "Android"],
      experience: "4+ years",
      currentProject: "Mobile Banking App",
      bio: "Cross-platform mobile development expert focused on native performance and user experience. Bridges the gap between web and mobile.",
      github: "david-mobile-dev",
      linkedin: "david-kim-mobile",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === teamMembers?.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? teamMembers?.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Meet Our Team
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Talented individuals who bring diverse expertise and collaborative
            spirit to every project. Get to know the people behind the code.
          </p>
        </div>

        <div className="relative">
          {/* Main Carousel */}
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {teamMembers?.map((member) => (
                <div key={member?.id} className="w-full flex-shrink-0">
                  <div className="bg-card border border-border rounded-xl p-8 mx-4">
                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                      {/* Member Image */}
                      <div className="relative">
                        <div className="relative z-10">
                          <Image
                            src={member?.avatar}
                            alt={member?.avatarAlt}
                            className="w-full max-w-sm mx-auto h-80 object-cover rounded-xl shadow-large"
                          />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-daffodil/20 to-spring-green/20 rounded-xl transform rotate-3 scale-105 -z-10"></div>
                      </div>

                      {/* Member Info */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-2xl font-bold text-foreground mb-2">
                            {member?.name}
                          </h3>
                          <p className="text-lg text-primary font-medium mb-4">
                            {member?.role}
                          </p>
                          <p className="text-muted-foreground leading-relaxed">
                            {member?.bio}
                          </p>
                        </div>

                        {/* Expertise Tags */}
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-3">
                            Expertise Areas
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {member?.expertise?.map((skill, index) => (
                              <span
                                key={index}
                                className="px-3 py-1 bg-daffodil/10 text-forest-green text-sm rounded-full font-medium"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-muted/50 rounded-lg p-4">
                            <div className="text-sm text-muted-foreground mb-1">
                              Experience
                            </div>
                            <div className="font-semibold text-foreground">
                              {member?.experience}
                            </div>
                          </div>
                          <div className="bg-muted/50 rounded-lg p-4">
                            <div className="text-sm text-muted-foreground mb-1">
                              Current Project
                            </div>
                            <div className="font-semibold text-foreground text-sm">
                              {member?.currentProject}
                            </div>
                          </div>
                        </div>

                        {/* Social Links */}
                        <div className="flex items-center space-x-4">
                          <Link
                            to="/team-member-profile"
                            className="flex items-center space-x-2 bg-forest-green hover:bg-forest-green/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-natural animate-grow"
                          >
                            <Icon name="User" size={16} />
                            <span>View Profile</span>
                          </Link>
                          <div className="flex items-center space-x-2">
                            <button className="p-2 bg-muted hover:bg-muted/80 rounded-lg transition-natural">
                              <Icon
                                name="Github"
                                size={16}
                                className="text-muted-foreground"
                              />
                            </button>
                            <button className="p-2 bg-muted hover:bg-muted/80 rounded-lg transition-natural">
                              <Icon
                                name="Linkedin"
                                size={16}
                                className="text-muted-foreground"
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-card border border-border rounded-full shadow-medium hover:shadow-large transition-natural flex items-center justify-center group"
          >
            <Icon
              name="ChevronLeft"
              size={20}
              className="text-muted-foreground group-hover:text-primary"
            />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-card border border-border rounded-full shadow-medium hover:shadow-large transition-natural flex items-center justify-center group"
          >
            <Icon
              name="ChevronRight"
              size={20}
              className="text-muted-foreground group-hover:text-primary"
            />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {teamMembers?.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-natural ${
                  index === currentIndex
                    ? "bg-forest-green"
                    : "bg-muted hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link to="/team-collective">
            <button className="inline-flex items-center space-x-2 bg-coral-accent hover:bg-coral-accent/90 text-white px-6 py-3 rounded-lg font-medium transition-natural animate-grow">
              <span>Meet The Full Team</span>
              <Icon name="Users" size={16} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TeamMemberCarousel;
