import React from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const FilterPanel = ({
  filters,
  onFilterChange,
  onClearFilters,
  isOpen,
  onToggle,
}) => {
  const statusOptions = [
    { value: "all", label: "All Status", count: 24 },
    { value: "completed", label: "Completed", count: 8 },
    { value: "in-progress", label: "In Progress", count: 12 },
    { value: "planning", label: "Planning", count: 3 },
    { value: "on-hold", label: "On Hold", count: 1 },
  ];

  const technologyOptions = [
    { value: "react", label: "React", count: 18 },
    { value: "nextjs", label: "Next.js", count: 12 },
    { value: "typescript", label: "TypeScript", count: 15 },
    { value: "tailwind", label: "Tailwind CSS", count: 20 },
    { value: "nodejs", label: "Node.js", count: 10 },
    { value: "mongodb", label: "MongoDB", count: 8 },
    { value: "postgresql", label: "PostgreSQL", count: 6 },
    { value: "firebase", label: "Firebase", count: 5 },
  ];

  const priorityOptions = [
    { value: "all", label: "All Priority", count: 24 },
    { value: "high", label: "High Priority", count: 6 },
    { value: "medium", label: "Medium Priority", count: 12 },
    { value: "low", label: "Low Priority", count: 6 },
  ];

  const teamSizeOptions = [
    { value: "all", label: "Any Team Size", count: 24 },
    { value: "1-2", label: "1-2 Members", count: 8 },
    { value: "3-5", label: "3-5 Members", count: 12 },
    { value: "6+", label: "6+ Members", count: 4 },
  ];

  const handleStatusChange = (status) => {
    onFilterChange("status", status);
  };

  const handleTechnologyToggle = (tech) => {
    const currentTech = filters?.technologies || [];
    const newTech = currentTech?.includes(tech)
      ? currentTech?.filter((t) => t !== tech)
      : [...currentTech, tech];
    onFilterChange("technologies", newTech);
  };

  const handlePriorityChange = (priority) => {
    onFilterChange("priority", priority);
  };

  const handleTeamSizeChange = (size) => {
    onFilterChange("teamSize", size);
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.status && filters?.status !== "all") count++;
    if (filters?.technologies && filters?.technologies?.length > 0) count++;
    if (filters?.priority && filters?.priority !== "all") count++;
    if (filters?.teamSize && filters?.teamSize !== "all") count++;
    return count;
  };

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-6">
        <Button
          variant="outline"
          onClick={onToggle}
          className="w-full justify-between"
        >
          <div className="flex items-center gap-2">
            <Icon name="Filter" size={16} />
            <span>Filters</span>
            {getActiveFiltersCount() > 0 && (
              <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                {getActiveFiltersCount()}
              </span>
            )}
          </div>
          <Icon name={isOpen ? "ChevronUp" : "ChevronDown"} size={16} />
        </Button>
      </div>
      {/* Filter Panel */}
      <div
        className={`bg-card border border-border rounded-lg p-6 ${
          isOpen ? "block" : "hidden lg:block"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-heading font-semibold text-lg text-card-foreground">
            Filters
          </h3>
          {getActiveFiltersCount() > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              Clear All
            </Button>
          )}
        </div>

        <div className="space-y-6">
          {/* Project Status */}
          <div>
            <h4 className="font-medium text-sm text-card-foreground mb-3">
              Project Status
            </h4>
            <div className="space-y-2">
              {statusOptions?.map((option) => (
                <label
                  key={option?.value}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="status"
                      value={option?.value}
                      checked={filters?.status === option?.value}
                      onChange={() => handleStatusChange(option?.value)}
                      className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
                    />
                    <span className="text-sm text-card-foreground group-hover:text-primary transition-natural">
                      {option?.label}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {option?.count}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="font-medium text-sm text-card-foreground mb-3">
              Technologies
            </h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {technologyOptions?.map((option) => (
                <label
                  key={option?.value}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={
                        filters?.technologies?.includes(option?.value) || false
                      }
                      onChange={() => handleTechnologyToggle(option?.value)}
                      className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2 rounded"
                    />
                    <span className="text-sm text-card-foreground group-hover:text-primary transition-natural">
                      {option?.label}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {option?.count}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Priority */}
          <div>
            <h4 className="font-medium text-sm text-card-foreground mb-3">
              Priority Level
            </h4>
            <div className="space-y-2">
              {priorityOptions?.map((option) => (
                <label
                  key={option?.value}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="priority"
                      value={option?.value}
                      checked={filters?.priority === option?.value}
                      onChange={() => handlePriorityChange(option?.value)}
                      className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
                    />
                    <span className="text-sm text-card-foreground group-hover:text-primary transition-natural">
                      {option?.label}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {option?.count}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Team Size */}
          <div>
            <h4 className="font-medium text-sm text-card-foreground mb-3">
              Team Size
            </h4>
            <div className="space-y-2">
              {teamSizeOptions?.map((option) => (
                <label
                  key={option?.value}
                  className="flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="teamSize"
                      value={option?.value}
                      checked={filters?.teamSize === option?.value}
                      onChange={() => handleTeamSizeChange(option?.value)}
                      className="w-4 h-4 text-primary border-border focus:ring-primary focus:ring-2"
                    />
                    <span className="text-sm text-card-foreground group-hover:text-primary transition-natural">
                      {option?.label}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {option?.count}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;
