import React from "react";
import Icon from "../../../components/AppIcon";

const ProcessHero = () => {
  return (
    <section className="relative bg-gradient-to-br from-daffodil/10 via-spring-green/5 to-forest-green/10 pt-24 pb-16">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23F4D03F%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-border mb-6">
            <Icon name="GitBranch" size={16} className="text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Development Excellence
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            Our Development
            <span className="block text-transparent bg-gradient-to-r from-primary via-spring-green to-coral-accent bg-clip-text">
              Process & Methodology
            </span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
            Transparent workflows, proven methodologies, and collaborative
            frameworks that drive successful project outcomes. Discover how we
            transform ideas into exceptional digital experiences through
            structured processes and continuous improvement.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span>Agile Development</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span>Quality Assurance</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span>Continuous Integration</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessHero;
