import React from "react";
import { Link } from "react-router-dom";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";
import Button from "../../../components/ui/Button";

const RelatedProjects = ({ relatedProjects }) => {
  return (
    <div className="bg-card rounded-2xl border border-border shadow-soft p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon
              name="Grid3X3"
              size={20}
              className="text-secondary-foreground"
            />
          </div>
          <h2 className="text-2xl font-semibold text-foreground">
            Related Projects
          </h2>
        </div>
        <Link to="/projects-overview">
          <Button
            variant="outline"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
          >
            View All Projects
          </Button>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedProjects?.map((project) => (
          <Link
            key={project?.id}
            to="/project-detail"
            className="group bg-muted/30 rounded-xl overflow-hidden hover:shadow-medium transition-natural animate-grow"
          >
            <div className="aspect-video overflow-hidden">
              <Image
                src={project?.image}
                alt={project?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-natural"
              />
            </div>

            <div className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`px-2 py-1 rounded-md text-xs font-medium ${
                    project?.status === "Completed"
                      ? "bg-success/10 text-success"
                      : project?.status === "In Progress"
                      ? "bg-warning/10 text-warning"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {project?.status}
                </span>
                <span className="text-xs text-muted-foreground">
                  {project?.duration}
                </span>
              </div>

              <div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-natural mb-1">
                  {project?.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {project?.description}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {project?.technologies?.slice(0, 3)?.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {project?.technologies?.length > 3 && (
                    <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                      +{project?.technologies?.length - 3}
                    </span>
                  )}
                </div>
                <Icon
                  name="ArrowRight"
                  size={16}
                  className="text-muted-foreground group-hover:text-primary transition-natural"
                />
              </div>

              <div className="flex items-center space-x-2 pt-2 border-t border-border">
                <div className="flex -space-x-2">
                  {project?.teamMembers?.slice(0, 3)?.map((member, index) => (
                    <div
                      key={index}
                      className="w-6 h-6 rounded-full overflow-hidden border-2 border-background"
                    >
                      <Image
                        src={member?.avatar}
                        alt={member?.avatarAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {project?.teamMembers?.length > 3 && (
                    <div className="w-6 h-6 rounded-full bg-muted border-2 border-background flex items-center justify-center">
                      <span className="text-xs text-muted-foreground font-medium">
                        +{project?.teamMembers?.length - 3}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  {project?.teamMembers?.length} team member
                  {project?.teamMembers?.length !== 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {/* Call to Action */}
      <div className="mt-8 text-center p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/10">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Interested in Similar Work?
        </h3>
        <p className="text-muted-foreground mb-4">
          Let's discuss how we can bring your project ideas to life with our
          proven development approach.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="default"
            iconName="MessageCircle"
            iconPosition="left"
          >
            Start Discussion
          </Button>
          <Button variant="outline" iconName="Calendar" iconPosition="left">
            Schedule Consultation
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RelatedProjects;
