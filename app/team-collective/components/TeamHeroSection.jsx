import React from "react";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";

const TeamHeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-daffodil/10 via-spring-green/5 to-forest-green/10 pt-24 pb-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-spring-green rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-daffodil rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center shadow-organic">
                  <Icon name="Users" size={24} className="text-forest-green" />
                </div>
                <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
                  Our Collective
                </span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Where Individual Talents
                <span className="block text-primary">Bloom Together</span>
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed">
                We're more than developers—we're a collective of passionate
                creators who believe that the best solutions emerge when diverse
                minds collaborate with transparency, trust, and shared purpose.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">8+</div>
                <div className="text-sm text-muted-foreground">
                  Team Members
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">
                  Projects Delivered
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">3</div>
                <div className="text-sm text-muted-foreground">
                  Years Together
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-natural animate-grow">
                <Icon name="MessageCircle" size={18} />
                <span>Start Collaboration</span>
              </button>
              <button className="flex items-center justify-center space-x-2 border border-border text-foreground px-6 py-3 rounded-lg font-medium hover:bg-muted transition-natural">
                <Icon name="Play" size={18} />
                <span>Watch Our Story</span>
              </button>
            </div>
          </div>

          {/* Team Image */}
          <div className="relative">
            <div className="relative bg-card rounded-2xl p-6 shadow-large">
              <Image
                src="https://images.unsplash.com/photo-1690191968764-7332707854bc"
                alt="Diverse team of web developers collaborating around a conference table with laptops and design sketches"
                className="w-full h-80 object-cover rounded-xl"
              />

              {/* Floating Cards */}
              <div className="absolute -top-4 -left-4 bg-card border border-border rounded-lg p-3 shadow-medium">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                    <Icon name="Check" size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Active Projects</div>
                    <div className="text-xs text-muted-foreground">
                      12 in progress
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-lg p-3 shadow-medium">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-daffodil rounded-full flex items-center justify-center">
                    <Icon name="Zap" size={16} className="text-forest-green" />
                  </div>
                  <div>
                    <div className="text-sm font-medium">Team Velocity</div>
                    <div className="text-xs text-muted-foreground">
                      95% on-time
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamHeroSection;
