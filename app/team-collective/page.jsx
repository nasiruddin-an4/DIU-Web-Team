import React from "react";
import Header from "../../components/ui/Header";
import TeamHeroSection from "./components/TeamHeroSection";
import TeamValuesSection from "./components/TeamValuesSection";
import TeamFormationStory from "./components/TeamFormationStory";
import CollaborativeWorkflow from "./components/CollaborativeWorkflow";
import TeamChemistryMapping from "./components/TeamChemistryMapping";
import SharedLearningInitiatives from "./components/SharedLearningInitiatives";
import CollectiveAchievements from "./components/CollectiveAchievements";
import Icon from "../../components/AppIcon";

const TeamCollective = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <TeamHeroSection />
      {/* Team Values */}
      <TeamValuesSection />
      {/* Formation Story */}
      <TeamFormationStory />
      {/* Collaborative Workflow */}
      <CollaborativeWorkflow />
      {/* Team Chemistry Mapping */}
      <TeamChemistryMapping />
      {/* Shared Learning Initiatives */}
      <SharedLearningInitiatives />
      {/* Collective Achievements */}
      <CollectiveAchievements />
      {/* Footer CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-spring-green/5 to-daffodil/5">
        <div className="container mx-auto px-4 lg:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-gradient-to-br from-daffodil to-spring-green rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-organic">
              <Icon name="Heart" size={32} className="text-forest-green" />
            </div>

            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
              Join Our Collaborative Journey
            </h2>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Whether you're looking for a development partner who values
              transparency, a team member who shares our collaborative spirit,
              or simply want to learn from our open processes—we'd love to
              connect with you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-8 py-4 rounded-lg font-medium hover:bg-primary/90 transition-natural animate-grow">
                <Icon name="MessageCircle" size={20} />
                <span>Start a Conversation</span>
              </button>
              <button className="flex items-center justify-center space-x-2 border border-border text-foreground px-8 py-4 rounded-lg font-medium hover:bg-muted transition-natural">
                <Icon name="Users" size={20} />
                <span>Meet the Team</span>
              </button>
              <button className="flex items-center justify-center space-x-2 border border-border text-foreground px-8 py-4 rounded-lg font-medium hover:bg-muted transition-natural">
                <Icon name="BookOpen" size={20} />
                <span>Explore Our Process</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="text-forest-green"
                  >
                    <path
                      d="M12 2C12 2 8 6 8 12C8 16 10 18 12 18C14 18 16 16 16 12C16 6 12 2 12 2Z"
                      fill="currentColor"
                      fillOpacity="0.8"
                    />
                    <path
                      d="M12 18C12 18 10 20 8 22M12 18C12 18 14 20 16 22"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="12" cy="8" r="2" fill="white" />
                  </svg>
                </div>
                <span className="text-xl font-bold">Daffodil Web Team</span>
              </div>
              <p className="text-background/70 mb-4 max-w-md">
                A collective of passionate developers creating transparent,
                collaborative, and impactful web solutions that bloom into
                lasting partnerships.
              </p>
              <div className="flex space-x-4">
                <Icon
                  name="Github"
                  size={20}
                  className="text-background/70 hover:text-background cursor-pointer transition-natural"
                />
                <Icon
                  name="Twitter"
                  size={20}
                  className="text-background/70 hover:text-background cursor-pointer transition-natural"
                />
                <Icon
                  name="Linkedin"
                  size={20}
                  className="text-background/70 hover:text-background cursor-pointer transition-natural"
                />
                <Icon
                  name="Mail"
                  size={20}
                  className="text-background/70 hover:text-background cursor-pointer transition-natural"
                />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <div className="text-background/70 hover:text-background cursor-pointer transition-natural">
                  Our Projects
                </div>
                <div className="text-background/70 hover:text-background cursor-pointer transition-natural">
                  Team Members
                </div>
                <div className="text-background/70 hover:text-background cursor-pointer transition-natural">
                  Our Process
                </div>
                <div className="text-background/70 hover:text-background cursor-pointer transition-natural">
                  Knowledge Base
                </div>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Get in Touch</h4>
              <div className="space-y-2 text-background/70">
                <div>hello@daffodilweb.team</div>
                <div>+1 (555) 123-4567</div>
                <div>San Francisco, CA</div>
              </div>
            </div>
          </div>

          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/70">
            <p>
              &copy; {new Date()?.getFullYear()} Daffodil Web Team. All rights
              reserved. Built with transparency and collaboration.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TeamCollective;
