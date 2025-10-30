"use client";

import Image from "next/image";
import Link from "next/link";
import { FolderOpen, Users, Sparkles, Code } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-background via-muted to-background overflow-hidden flex items-center">
      {/* Content */}
      <div className="relative container mx-auto px-4 md:px-0 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* ---------- Left Content ---------- */}
          <div className="space-y-8">
            {/* Title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-600 leading-tight">
              Where Ideas <span className="text-brandblue">Bloom</span> Into
              Digital Reality
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-muted-foreground">
              We're a collective of passionate developers who believe in
              transparent processes, collaborative growth, and delivering web
              solutions that make a lasting impact. Every project is a journey
              we document and share.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/projects"
                className="flex items-center justify-center gap-2 rounded-lg bg-brandblue text-white hover:bg-brandblue/90 px-6 py-3 text-base font-medium shadow-md transition-all hover:scale-[1.03]"
              >
                Explore Our Work
              </Link>

              <Link
                href="/team"
                className="flex items-center justify-center gap-2 rounded-lg border border-border text-foreground hover:bg-muted px-6 py-3 text-base font-medium transition-all hover:scale-[1.03]"
              >
                Meet The Team
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-5 border-t border-border">
              {[
                { value: "24+", label: "Projects Delivered" },
                { value: "64", label: "Team Members" },
                { value: "98%", label: "Client Satisfaction" },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-bold text-brandblue">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-500 font-medium mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ---------- Right Content ---------- */}
          <div className="relative group">
            {/* Main Hero Image */}
            <div className="relative z-10">
              <Image
                src="https://images.unsplash.com/photo-1531537264351-c1952d1db1f5"
                alt="Diverse team of web developers collaborating around a modern workspace"
                width={600}
                height={500}
                className="w-full h-auto rounded-2xl object-cover shadow-xl"
                priority
              />

              {/* Floating cards */}
              <div className="absolute -top-5 -left-5 bg-white border border-border rounded-lg p-4 shadow-lg animate-float-slow">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-spring-green rounded-full" />
                  <span className="text-sm font-medium">5 Active Projects</span>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-5 bg-white border border-border rounded-lg p-4 shadow-lg animate-float-delay">
                <div className="flex items-center space-x-2">
                  <Code size={16} className="text-coral-accent" />
                  <span className="text-sm font-medium">
                    React • Node.js • Python
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
