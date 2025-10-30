import React from "react";
import Image from "../../../components/AppImage";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const CertificationsDisplay = ({ certifications }) => {
  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-soft">
      <h3 className="text-lg font-semibold text-foreground mb-6">
        Certifications & Achievements
      </h3>
      <div className="grid gap-4">
        {certifications?.map((cert) => (
          <div
            key={cert?.id}
            className="flex items-center space-x-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-natural"
          >
            <Image
              src={cert?.badgeImage}
              alt={cert?.badgeImageAlt}
              className="w-12 h-12 object-contain"
            />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-foreground">
                {cert?.name}
              </h4>
              <p className="text-xs text-muted-foreground mb-1">
                {cert?.issuer}
              </p>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span className="flex items-center space-x-1">
                  <Icon name="Calendar" size={12} />
                  <span>Issued: {cert?.issueDate}</span>
                </span>
                {cert?.expiryDate && (
                  <span className="flex items-center space-x-1">
                    <Icon name="Clock" size={12} />
                    <span>Expires: {cert?.expiryDate}</span>
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {cert?.verified && (
                <div className="flex items-center space-x-1 text-success">
                  <Icon name="CheckCircle" size={16} />
                  <span className="text-xs font-medium">Verified</span>
                </div>
              )}
              <Button variant="ghost" size="sm">
                <Icon name="ExternalLink" size={14} />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CertificationsDisplay;
