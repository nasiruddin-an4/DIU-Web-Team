import React from "react";
import Image from "../../../components/AppImage";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const PersonalBlogSection = ({ articles }) => {
  return (
    <div className="bg-card rounded-lg p-6 border border-border shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">
          Recent Articles
        </h3>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </div>
      <div className="space-y-4">
        {articles?.map((article) => (
          <div
            key={article?.id}
            className="flex items-start space-x-4 p-4 hover:bg-muted/50 rounded-lg transition-natural cursor-pointer"
          >
            <Image
              src={article?.thumbnail}
              alt={article?.thumbnailAlt}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground mb-1 line-clamp-2">
                {article?.title}
              </h4>
              <p className="text-xs text-muted-foreground mb-2">
                {article?.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span className="flex items-center space-x-1">
                    <Icon name="Calendar" size={12} />
                    <span>{article?.publishDate}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="Eye" size={12} />
                    <span>{article?.views}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Icon name="MessageCircle" size={12} />
                    <span>{article?.comments}</span>
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {article?.tags?.slice(0, 2)?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PersonalBlogSection;
