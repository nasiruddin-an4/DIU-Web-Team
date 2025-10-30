import React from "react";

import Image from "../../../components/AppImage";
import Button from "../../../components/ui/Button";

const ProjectHeader = ({ project }) => {
  return (
    <div className="relative bg-gradient-to-br from-primary/5 to-accent/10 rounded-2xl p-8 mb-8 overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-daffodil/20 to-transparent rounded-full -translate-y-32 translate-x-32"></div>
      <div className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-start gap-8">
          {/* Project Image */}
          <div className="flex-shrink-0">
            <div className="w-full lg:w-80 h-48 lg:h-60 rounded-xl overflow-hidden shadow-medium">
              <Image
                src={project?.image}
                alt={project?.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Project Info */}
          <div className="flex-1 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    project?.status === "Completed"
                      ? "bg-success/10 text-success"
                      : project?.status === "In Progress"
                      ? "bg-warning/10 text-warning"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {project?.status}
                </span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary-foreground rounded-full text-sm font-medium">
                  {project?.category}
                </span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
                {project?.title}
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {project?.description}
              </p>
            </div>

            {/* Project Meta */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="font-semibold text-foreground">
                  {project?.duration}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Team Size</p>
                <p className="font-semibold text-foreground">
                  {project?.teamSize}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Client</p>
                <p className="font-semibold text-foreground">
                  {project?.client}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Completion</p>
                <p className="font-semibold text-foreground">
                  {project?.completion}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              {project?.liveUrl && (
                <Button
                  variant="default"
                  iconName="ExternalLink"
                  iconPosition="right"
                >
                  View Live Site
                </Button>
              )}
              {project?.githubUrl && (
                <Button variant="outline" iconName="Github" iconPosition="left">
                  View Code
                </Button>
              )}
              <Button variant="ghost" iconName="Share2" iconPosition="left">
                Share Project
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectHeader;
