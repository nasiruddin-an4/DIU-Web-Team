import React from "react";
import Icon from "../../../components/AppIcon";

const ProjectContributionTimeline = ({ contributions }) => {
  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Project Contributions
      </h3>
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border"></div>

        <div className="space-y-6">
          {contributions?.map((contribution, index) => (
            <div
              key={contribution?.id}
              className="relative flex items-start space-x-4"
            >
              {/* Timeline Dot */}
              <div
                className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                  contribution?.status === "completed"
                    ? "bg-success border-success"
                    : contribution?.status === "in-progress"
                    ? "bg-warning border-warning"
                    : "bg-muted border-border"
                }`}
              >
                <Icon
                  name={
                    contribution?.status === "completed" ? "Check" : "Clock"
                  }
                  size={14}
                  color="white"
                />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-medium text-foreground">
                    {contribution?.project}
                  </h4>
                  <span className="text-xs text-muted-foreground">
                    {contribution?.date}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {contribution?.role}
                </p>
                <p className="text-sm text-foreground">
                  {contribution?.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1 mt-2">
                  {contribution?.technologies?.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectContributionTimeline;
