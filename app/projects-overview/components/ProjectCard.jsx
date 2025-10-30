import React from "react";
import { Link } from "react-router-dom";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";

const ProjectCard = ({ project, viewMode = "grid" }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "bg-success text-success-foreground";
      case "in-progress":
        return "bg-warning text-warning-foreground";
      case "planning":
        return "bg-secondary text-secondary-foreground";
      case "on-hold":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "high":
        return "AlertTriangle";
      case "medium":
        return "Clock";
      case "low":
        return "Minus";
      default:
        return "Minus";
    }
  };

  if (viewMode === "list") {
    return (
      <div className="bg-card border border-border rounded-lg p-6 hover:shadow-medium transition-natural animate-grow">
        <div className="flex items-start justify-between gap-6">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={project?.image}
                alt={project?.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h3 className="font-heading font-semibold text-lg text-card-foreground mb-1">
                    {project?.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {project?.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                      project?.status
                    )}`}
                  >
                    {project?.status?.replace("-", " ")}
                  </span>
                  <Icon
                    name={getPriorityIcon(project?.priority)}
                    size={16}
                    className="text-muted-foreground"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Icon
                      name="Calendar"
                      size={14}
                      className="text-muted-foreground"
                    />
                    <span className="text-xs text-muted-foreground">
                      {project?.timeline}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Icon
                      name="Users"
                      size={14}
                      className="text-muted-foreground"
                    />
                    <span className="text-xs text-muted-foreground">
                      {project?.teamSize} members
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {project?.technologies?.slice(0, 3)?.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                  {project?.technologies?.length > 3 && (
                    <span className="text-xs text-muted-foreground">
                      +{project?.technologies?.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <Link
            to="/project-detail"
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-natural text-sm font-medium"
          >
            <span>View Details</span>
            <Icon name="ArrowRight" size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-medium transition-natural animate-grow group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={project?.image}
          alt={project?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-natural"
        />

        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
              project?.status
            )}`}
          >
            {project?.status?.replace("-", " ")}
          </span>
          <Icon
            name={getPriorityIcon(project?.priority)}
            size={16}
            className="text-white bg-black/20 rounded-full p-1"
          />
        </div>

        <div className="absolute top-4 right-4">
          <div className="bg-black/20 backdrop-blur-sm rounded-lg px-2 py-1">
            <span className="text-white text-xs font-medium">
              {project?.progress}%
            </span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="mb-4">
          <h3 className="font-heading font-semibold text-lg text-card-foreground mb-2">
            {project?.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-3">
            {project?.description}
          </p>
        </div>

        <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Icon name="Calendar" size={14} />
            <span>{project?.timeline}</span>
          </div>
          <div className="flex items-center gap-1">
            <Icon name="Users" size={14} />
            <span>{project?.teamSize} members</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {project?.technologies?.slice(0, 4)?.map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-accent/10 text-accent text-xs rounded-md"
            >
              {tech}
            </span>
          ))}
          {project?.technologies?.length > 4 && (
            <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
              +{project?.technologies?.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex -space-x-2">
            {project?.teamMembers?.slice(0, 3)?.map((member, index) => (
              <div
                key={index}
                className="w-8 h-8 rounded-full border-2 border-card overflow-hidden"
              >
                <Image
                  src={member?.avatar}
                  alt={member?.avatarAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {project?.teamMembers?.length > 3 && (
              <div className="w-8 h-8 rounded-full border-2 border-card bg-muted flex items-center justify-center">
                <span className="text-xs text-muted-foreground">
                  +{project?.teamMembers?.length - 3}
                </span>
              </div>
            )}
          </div>

          <Link
            to="/project-detail"
            className="flex items-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-natural text-sm font-medium"
          >
            <span>View</span>
            <Icon name="ArrowRight" size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
