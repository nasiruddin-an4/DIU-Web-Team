import React from "react";
import Icon from "../../../components/AppIcon";

const TechnologyCloud = ({ projects, onTechnologyFilter }) => {
  // Extract all technologies and count their usage
  const technologyCounts = projects?.reduce((acc, project) => {
    project?.technologies?.forEach((tech) => {
      acc[tech] = (acc?.[tech] || 0) + 1;
    });
    return acc;
  }, {});

  // Sort technologies by usage count
  const sortedTechnologies = Object.entries(technologyCounts)
    ?.sort(([, a], [, b]) => b - a)
    ?.slice(0, 12); // Show top 12 technologies

  const getIconForTechnology = (tech) => {
    const iconMap = {
      React: "Atom",
      "Next.js": "Zap",
      TypeScript: "Code",
      "Tailwind CSS": "Palette",
      "Node.js": "Server",
      MongoDB: "Database",
      PostgreSQL: "HardDrive",
      Firebase: "Flame",
      "Vue.js": "Triangle",
      Angular: "Hexagon",
      Express: "Globe",
      GraphQL: "Share2",
    };
    return iconMap?.[tech] || "Code2";
  };

  const getSizeClass = (count, maxCount) => {
    const ratio = count / maxCount;
    if (ratio >= 0.8) return "text-lg px-4 py-3";
    if (ratio >= 0.6) return "text-base px-3 py-2";
    if (ratio >= 0.4) return "text-sm px-3 py-2";
    return "text-xs px-2 py-1";
  };

  const getColorClass = (count, maxCount) => {
    const ratio = count / maxCount;
    if (ratio >= 0.8) return "bg-primary text-primary-foreground";
    if (ratio >= 0.6) return "bg-accent text-accent-foreground";
    if (ratio >= 0.4) return "bg-secondary text-secondary-foreground";
    return "bg-muted text-muted-foreground";
  };

  const maxCount = Math.max(...Object.values(technologyCounts));

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading font-semibold text-lg text-card-foreground">
          Technology Stack
        </h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="Layers" size={16} />
          <span>{Object.keys(technologyCounts)?.length} technologies</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {sortedTechnologies?.map(([tech, count]) => (
          <button
            key={tech}
            onClick={() => onTechnologyFilter(tech)}
            className={`
              inline-flex items-center gap-2 rounded-lg font-medium transition-natural
              hover:scale-105 hover:shadow-soft
              ${getSizeClass(count, maxCount)}
              ${getColorClass(count, maxCount)}
            `}
            title={`${tech} - Used in ${count} project${count > 1 ? "s" : ""}`}
          >
            <Icon name={getIconForTechnology(tech)} size={16} />
            <span>{tech}</span>
            <span className="opacity-75 font-normal">({count})</span>
          </button>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Click any technology to filter projects
          </span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-primary rounded"></div>
              <span className="text-xs text-muted-foreground">Most Used</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-muted rounded"></div>
              <span className="text-xs text-muted-foreground">Less Used</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnologyCloud;
