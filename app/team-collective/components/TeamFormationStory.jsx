import React, { useState } from "react";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";

const TeamFormationStory = () => {
  const [activeYear, setActiveYear] = useState(2022);

  const timeline = [
    {
      year: 2022,
      title: "The Seed",
      subtitle: "Humble Beginnings",
      description:
        "Three passionate developers met at a local tech meetup, sharing frustrations about traditional agency approaches. We decided to experiment with radical transparency and collaborative development.",
      image: "https://images.unsplash.com/photo-1573167243872-43c6433b9d40",
      imageAlt:
        "Three people having an animated discussion at a coffee shop with laptops and notebooks on the table",
      metrics: {
        members: 3,
        projects: 2,
        clients: 1,
      },
      highlights: [
        "First transparent project documentation",
        "Established weekly knowledge sharing",
        "Created our collaborative workflow",
      ],
    },
    {
      year: 2023,
      title: "Growth & Learning",
      subtitle: "Expanding Horizons",
      description:
        "Word spread about our unique approach. We welcomed new team members who shared our values, each bringing specialized skills that strengthened our collective expertise.",
      image: "https://images.unsplash.com/photo-1690192053559-6753ee4dd5e9",
      imageAlt:
        "Diverse team of six people collaborating around a large whiteboard covered with project diagrams and sticky notes",
      metrics: {
        members: 6,
        projects: 18,
        clients: 12,
      },
      highlights: [
        "Launched open-source contributions",
        "Developed our mentorship program",
        "First major enterprise client",
      ],
    },
    {
      year: 2024,
      title: "Collective Mastery",
      subtitle: "Refined Excellence",
      description:
        "Today, we're a mature collective that balances individual expertise with seamless collaboration. Our transparent approach has become our signature, attracting clients who value partnership over vendor relationships.",
      image: "https://images.unsplash.com/photo-1690192078982-d3d2f89059ee",
      imageAlt:
        "Modern office space with eight team members working collaboratively on multiple projects with large monitors and collaborative tools",
      metrics: {
        members: 8,
        projects: 50,
        clients: 35,
      },
      highlights: [
        "Industry recognition for transparency",
        "Launched team culture documentation",
        "Established partnership network",
      ],
    },
  ];

  const activeStory = timeline?.find((story) => story?.year === activeYear);

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 lg:px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center">
              <Icon name="Clock" size={20} className="text-forest-green" />
            </div>
            <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              Our Journey
            </span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            How We Grew Together
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every great team has an origin story. Ours is about choosing
            collaboration over competition, transparency over secrecy, and
            collective growth over individual success.
          </p>
        </div>

        {/* Timeline Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-muted rounded-lg p-1">
            {timeline?.map((story) => (
              <button
                key={story?.year}
                onClick={() => setActiveYear(story?.year)}
                className={`px-6 py-3 rounded-md font-medium transition-natural ${
                  activeYear === story?.year
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {story?.year}
              </button>
            ))}
          </div>
        </div>

        {/* Active Story Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Story Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="text-4xl font-bold text-primary">
                  {activeStory?.year}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">
                    {activeStory?.title}
                  </h3>
                  <p className="text-primary font-medium">
                    {activeStory?.subtitle}
                  </p>
                </div>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {activeStory?.description}
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center p-4 bg-card border border-border rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {activeStory?.metrics?.members}
                </div>
                <div className="text-sm text-muted-foreground">
                  Team Members
                </div>
              </div>
              <div className="text-center p-4 bg-card border border-border rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {activeStory?.metrics?.projects}
                </div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center p-4 bg-card border border-border rounded-lg">
                <div className="text-2xl font-bold text-primary">
                  {activeStory?.metrics?.clients}
                </div>
                <div className="text-sm text-muted-foreground">Clients</div>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">Key Milestones</h4>
              <div className="space-y-2">
                {activeStory?.highlights?.map((highlight, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-success rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name="Check" size={14} className="text-white" />
                    </div>
                    <span className="text-muted-foreground">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Story Image */}
          <div className="relative">
            <div className="relative bg-card rounded-2xl p-6 shadow-large">
              <Image
                src={activeStory?.image}
                alt={activeStory?.imageAlt}
                className="w-full h-80 object-cover rounded-xl"
              />

              {/* Year Badge */}
              <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-lg shadow-medium">
                {activeStory?.year}
              </div>

              {/* Progress Indicator */}
              <div className="absolute bottom-2 right-2 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" size={16} className="text-success" />
                  <span className="text-sm font-medium text-foreground">
                    Growing Strong
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Progress */}
        <div className="mt-16">
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-border rounded-full"></div>
            <div className="relative flex justify-between">
              {timeline?.map((story, index) => (
                <div
                  key={story?.year}
                  className={`w-4 h-4 rounded-full border-2 ${
                    story?.year <= activeYear
                      ? "bg-primary border-primary"
                      : "bg-background border-border"
                  }`}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamFormationStory;
