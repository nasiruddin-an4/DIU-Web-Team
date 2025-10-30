import React from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const SocialMediaLinks = ({ socialLinks }) => {
  const getSocialIcon = (platform) => {
    const iconMap = {
      github: "Github",
      linkedin: "Linkedin",
      twitter: "Twitter",
      dribbble: "Dribbble",
      behance: "Palette",
      website: "Globe",
      email: "Mail",
    };
    return iconMap?.[platform?.toLowerCase()] || "Link";
  };

  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-4">
        Connect & Follow
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {socialLinks?.map((link) => (
          <Button
            key={link?.platform}
            variant="outline"
            size="sm"
            className="flex items-center justify-center space-x-2 h-12"
          >
            <Icon name={getSocialIcon(link?.platform)} size={16} />
            <span className="text-xs font-medium">{link?.platform}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default SocialMediaLinks;
