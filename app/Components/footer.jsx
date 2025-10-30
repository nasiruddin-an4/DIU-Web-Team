"use client";

import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

const Footer = () => {
  const year = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/homepage" },
    { name: "Projects", path: "/projects-overview" },
    { name: "Team", path: "/team-collective" },
    { name: "Process", path: "/process-methodology" },
  ];

  const socials = [
    { icon: Facebook, href: "https://facebook.com" },
    { icon: Twitter, href: "https://twitter.com" },
    { icon: Linkedin, href: "https://linkedin.com" },
    { icon: Instagram, href: "https://instagram.com" },
  ];

  return (
    <footer className="bg-background border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {/* Brand Section */}
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-daffodil to-spring-green rounded-lg flex items-center justify-center shadow-organic">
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
            <h2 className="font-heading font-bold text-lg text-foreground">
              Daffodil Web Team
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Innovating transparency through living web experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">Quick Links</h3>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link
                  href={link.path}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">Contact</h3>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-center space-x-2">
              <Mail size={16} className="text-primary" />
              <span>team@daffodilweb.dev</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone size={16} className="text-primary" />
              <span>+880 1234 567890</span>
            </li>
            <li className="flex items-center space-x-2">
              <MapPin size={16} className="text-primary" />
              <span>Daffodil Smart City, Dhaka</span>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="font-semibold text-foreground mb-3">Follow Us</h3>
          <div className="flex space-x-3">
            {socials.map(({ icon: Icon, href }) => (
              <Link
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Icon size={16} />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-border py-4">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>© {year} Daffodil Web Team. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            Designed by{" "}
            <span className="text-primary font-medium">Nasir Uddin</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
