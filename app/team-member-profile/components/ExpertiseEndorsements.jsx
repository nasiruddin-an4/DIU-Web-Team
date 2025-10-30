import React from "react";
import Image from "../../../components/AppImage";
import Icon from "../../../components/AppIcon";

const ExpertiseEndorsements = ({ endorsements }) => {
  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Team Endorsements
      </h3>
      <div className="space-y-4">
        {endorsements?.map((endorsement) => (
          <div
            key={endorsement?.id}
            className="flex items-start space-x-4 p-4 bg-muted/50 rounded-lg"
          >
            <Image
              src={endorsement?.endorserAvatar}
              alt={endorsement?.endorserAvatarAlt}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-sm font-medium text-foreground">
                  {endorsement?.endorserName}
                </h4>
                <div className="flex items-center space-x-1">
                  {[...Array(5)]?.map((_, i) => (
                    <Icon
                      key={i}
                      name="Star"
                      size={12}
                      color={
                        i < endorsement?.rating
                          ? "rgb(var(--color-warning))"
                          : "rgb(var(--color-muted-foreground))"
                      }
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted-foreground mb-2">
                {endorsement?.endorserRole}
              </p>
              <p className="text-sm text-foreground">{endorsement?.comment}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {endorsement?.skills?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpertiseEndorsements;
