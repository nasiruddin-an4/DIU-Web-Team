import React from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const CollaborationOpportunities = ({ opportunities }) => {
  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Collaboration Opportunities
      </h3>
      <div className="space-y-4">
        {opportunities?.map((opportunity) => (
          <div
            key={opportunity?.id}
            className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-natural"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h4 className="text-sm font-medium text-foreground mb-1">
                  {opportunity?.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {opportunity?.type}
                </p>
              </div>
              <span
                className={`px-2 py-1 text-xs rounded-md ${
                  opportunity?.urgency === "high"
                    ? "bg-error/10 text-error"
                    : opportunity?.urgency === "medium"
                    ? "bg-warning/10 text-warning"
                    : "bg-success/10 text-success"
                }`}
              >
                {opportunity?.urgency} priority
              </span>
            </div>

            <p className="text-sm text-foreground mb-3">
              {opportunity?.description}
            </p>

            <div className="flex flex-wrap gap-1 mb-3">
              {opportunity?.requiredSkills?.map((skill, index) => (
                <span
                  key={index}
                  className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-md"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span className="flex items-center space-x-1">
                  <Icon name="Clock" size={12} />
                  <span>{opportunity?.duration}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Icon name="Users" size={12} />
                  <span>{opportunity?.teamSize} members</span>
                </span>
              </div>
              <Button variant="outline" size="sm">
                Learn More
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollaborationOpportunities;
