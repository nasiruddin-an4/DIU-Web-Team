import React from "react";
import { Link } from "react-router-dom";
import Icon from "../../../components/AppIcon";
import Image from "../../../components/AppImage";

const TeamCollaboration = ({ project }) => {
  return (
    <div className="bg-card rounded-2xl border border-border shadow-soft p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Users" size={20} className="text-primary" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground">
          Team Collaboration
        </h2>
      </div>
      {/* Team Members */}
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Project Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project?.teamMembers?.map((member) => (
              <Link
                key={member?.id}
                to="/team-member-profile"
                className="group p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-natural"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={member?.avatar}
                      alt={member?.avatarAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground group-hover:text-primary transition-natural">
                      {member?.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {member?.role}
                    </p>
                  </div>
                  <Icon
                    name="ArrowRight"
                    size={16}
                    className="text-muted-foreground group-hover:text-primary transition-natural"
                  />
                </div>
                <div className="mt-3">
                  <p className="text-sm text-muted-foreground">
                    {member?.contribution}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {member?.skills?.slice(0, 3)?.map((skill, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Collaboration Timeline */}
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Collaboration Timeline
          </h3>
          <div className="space-y-4">
            {project?.timeline?.map((event, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name={event?.icon} size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-semibold text-foreground">
                      {event?.title}
                    </h4>
                    <span className="text-sm text-muted-foreground">
                      {event?.date}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {event?.description}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Icon
                      name="User"
                      size={14}
                      className="text-muted-foreground"
                    />
                    <span className="text-sm text-muted-foreground">
                      {event?.contributor}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Knowledge Sharing */}
        <div className="bg-accent/5 border border-accent/20 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-3">
            <Icon name="BookOpen" size={20} className="text-accent" />
            <h4 className="font-semibold text-accent">Knowledge Sharing</h4>
          </div>
          <div className="space-y-3">
            {project?.knowledgeSharing?.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-background rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <Icon
                    name={item?.type === "documentation" ? "FileText" : "Video"}
                    size={16}
                    className="text-accent"
                  />
                  <div>
                    <p className="font-medium text-foreground">{item?.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {item?.description}
                    </p>
                  </div>
                </div>
                <Icon
                  name="ExternalLink"
                  size={16}
                  className="text-muted-foreground"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamCollaboration;
