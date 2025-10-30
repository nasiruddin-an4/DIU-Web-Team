import React from "react";
import Icon from "../../../components/AppIcon";

const ProjectStats = ({ projects, filteredProjects }) => {
  const stats = [
    {
      label: "Total Projects",
      value: projects?.length,
      icon: "FolderOpen",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Completed",
      value: projects?.filter((p) => p?.status === "completed")?.length,
      icon: "CheckCircle",
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      label: "In Progress",
      value: projects?.filter((p) => p?.status === "in-progress")?.length,
      icon: "Clock",
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      label: "Team Members",
      value: new Set(projects.flatMap((p) => p.teamMembers.map((m) => m.id)))
        ?.size,
      icon: "Users",
      color: "text-accent",
      bgColor: "bg-accent/10",
    },
  ];

  const completionRate =
    projects?.length > 0
      ? Math.round(
          (projects?.filter((p) => p?.status === "completed")?.length /
            projects?.length) *
            100
        )
      : 0;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading font-semibold text-xl text-card-foreground">
          Project Overview
        </h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="TrendingUp" size={16} />
          <span>{completionRate}% completion rate</span>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats?.map((stat, index) => (
          <div key={index} className="text-center">
            <div
              className={`w-12 h-12 ${stat?.bgColor} rounded-lg flex items-center justify-center mx-auto mb-3`}
            >
              <Icon name={stat?.icon} size={24} className={stat?.color} />
            </div>
            <div className="text-2xl font-bold text-card-foreground mb-1">
              {stat?.value}
            </div>
            <div className="text-sm text-muted-foreground">{stat?.label}</div>
          </div>
        ))}
      </div>
      {filteredProjects?.length !== projects?.length && (
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Showing {filteredProjects?.length} of {projects?.length} projects
            </span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-primary font-medium">Filtered Results</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectStats;
