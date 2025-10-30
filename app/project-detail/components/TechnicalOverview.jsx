import React, { useState } from "react";
import Icon from "../../../components/AppIcon";

const TechnicalOverview = ({ project }) => {
  const [activeTab, setActiveTab] = useState("architecture");

  const tabs = [
    { id: "architecture", label: "Architecture", icon: "Layers" },
    { id: "technologies", label: "Tech Stack", icon: "Code" },
    { id: "features", label: "Key Features", icon: "Zap" },
    { id: "performance", label: "Performance", icon: "TrendingUp" },
  ];

  return (
    <div className="bg-card rounded-2xl border border-border shadow-soft overflow-hidden">
      <div className="border-b border-border">
        <div className="flex overflow-x-auto">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-natural ${
                activeTab === tab?.id
                  ? "text-primary border-b-2 border-primary bg-primary/5"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {activeTab === "architecture" && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              System Architecture
            </h3>
            <div className="bg-muted/30 rounded-xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {project?.architecture?.map((layer, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <Icon
                        name={layer?.icon}
                        size={24}
                        className="text-primary"
                      />
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">
                      {layer?.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {layer?.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="prose prose-sm max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {project?.architectureDescription}
              </p>
            </div>
          </div>
        )}

        {activeTab === "technologies" && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Technology Stack
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(project?.technologies)?.map(
                ([category, techs]) => (
                  <div key={category} className="space-y-3">
                    <h4 className="font-semibold text-foreground capitalize">
                      {category}
                    </h4>
                    <div className="space-y-2">
                      {techs?.map((tech, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg"
                        >
                          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Icon
                              name="Code"
                              size={16}
                              className="text-primary"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {tech?.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {tech?.version}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {activeTab === "features" && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Key Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project?.features?.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 p-4 bg-muted/30 rounded-xl"
                >
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon
                      name={feature?.icon}
                      size={20}
                      className="text-accent"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      {feature?.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {feature?.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "performance" && (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Performance Metrics
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project?.performance?.map((metric, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-muted/30 rounded-xl"
                >
                  <div className="text-2xl font-bold text-primary mb-1">
                    {metric?.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {metric?.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-success/5 border border-success/20 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="CheckCircle" size={20} className="text-success" />
                <h4 className="font-semibold text-success">
                  Performance Highlights
                </h4>
              </div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {project?.performanceHighlights?.map((highlight, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Icon
                      name="ArrowRight"
                      size={14}
                      className="text-success"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TechnicalOverview;
