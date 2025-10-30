import React from "react";
import Image from "../../../components/AppImage";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const ProfileHeader = ({ member }) => {
  return (
    <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg p-8 border border-border">
      <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
        {/* Profile Image */}
        <div className="relative">
          <Image
            src={member?.avatar}
            alt={member?.avatarAlt}
            className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-medium"
          />
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full border-4 border-white flex items-center justify-center">
            <Icon name="Check" size={14} color="white" />
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {member?.name}
              </h1>
              <p className="text-lg text-primary font-medium mb-2">
                {member?.role}
              </p>
              <p className="text-muted-foreground">{member?.bio}</p>
            </div>
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              <Button variant="outline" size="sm">
                <Icon name="MessageCircle" size={16} />
                Message
              </Button>
              <Button variant="default" size="sm">
                <Icon name="UserPlus" size={16} />
                Collaborate
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-primary">
                {member?.stats?.projectsCompleted}
              </div>
              <div className="text-xs text-muted-foreground">Projects</div>
            </div>
            <div className="text-center p-3 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-primary">
                {member?.stats?.yearsExperience}
              </div>
              <div className="text-xs text-muted-foreground">Years Exp</div>
            </div>
            <div className="text-center p-3 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-primary">
                {member?.stats?.teamCollaborations}
              </div>
              <div className="text-xs text-muted-foreground">
                Collaborations
              </div>
            </div>
            <div className="text-center p-3 bg-card rounded-lg border border-border">
              <div className="text-2xl font-bold text-primary">
                {member?.stats?.mentoringSessions}
              </div>
              <div className="text-xs text-muted-foreground">Mentoring</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
