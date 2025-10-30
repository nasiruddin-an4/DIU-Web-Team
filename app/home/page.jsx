import React from "react";
import Header from "../../components/ui/Header";
import HeroSection from "./components/HeroSection";
import ProjectStatusCards from "./components/ProjectStatusCards";
import TeamMemberCarousel from "./components/TeamMemberCarousel";
import TechnologyStack from "./components/TechnologyStack";
import ProcessOverview from "./components/ProcessOverview";
import ClientTestimonials from "./components/ClientTestimonials";
import ContactSection from "./components/ContactSection";

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ProjectStatusCards />
        <TeamMemberCarousel />
        <TechnologyStack />
        <ProcessOverview />
        <ClientTestimonials />
        <ContactSection />
      </main>
      {/* Footer */}
      <footer className="bg-forest-green text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid md:grid-cols-4 gap-8">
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
                <div>
                  <h3 className="font-bold text-xl">Daffodil Web Team</h3>
                  <p className="text-white/80 text-sm">
                    Living Workshop Transparency
                  </p>
                </div>
              </div>
              <p className="text-white/80 leading-relaxed max-w-md">
                A collective of passionate developers creating digital solutions
                through transparent processes and collaborative growth.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/80">
                <li>
                  <a
                    href="/projects-overview"
                    className="hover:text-white transition-natural"
                  >
                    Our Projects
                  </a>
                </li>
                <li>
                  <a
                    href="/team-collective"
                    className="hover:text-white transition-natural"
                  >
                    Our Team
                  </a>
                </li>
                <li>
                  <a
                    href="/process-methodology"
                    className="hover:text-white transition-natural"
                  >
                    Our Process
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-white/80 text-sm">
                <li>hello@daffodilwebteam.com</li>
                <li>+1 (555) 123-4567</li>
                <li>Available Mon-Fri, 9AM-6PM EST</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60 text-sm">
            <p>
              &copy; {new Date()?.getFullYear()} Daffodil Web Team. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
