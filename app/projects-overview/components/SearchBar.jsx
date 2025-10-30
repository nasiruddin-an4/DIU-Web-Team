import React, { useState } from "react";
import Icon from "../../../components/AppIcon";
import Button from "../../../components/ui/Button";

const SearchBar = ({
  searchTerm,
  onSearchChange,
  onSortChange,
  sortBy,
  viewMode,
  onViewModeChange,
}) => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const sortOptions = [
    { value: "newest", label: "Newest First", icon: "Calendar" },
    { value: "oldest", label: "Oldest First", icon: "CalendarDays" },
    { value: "name-asc", label: "Name A-Z", icon: "ArrowUp" },
    { value: "name-desc", label: "Name Z-A", icon: "ArrowDown" },
    { value: "progress", label: "Progress", icon: "TrendingUp" },
    { value: "priority", label: "Priority", icon: "AlertTriangle" },
  ];

  const getCurrentSortOption = () => {
    return (
      sortOptions?.find((option) => option?.value === sortBy) ||
      sortOptions?.[0]
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="flex-1 max-w-md">
          <div
            className={`relative transition-natural ${
              isSearchFocused ? "transform scale-105" : ""
            }`}
          >
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Icon
                name="Search"
                size={18}
                className={`transition-natural ${
                  isSearchFocused ? "text-primary" : "text-muted-foreground"
                }`}
              />
            </div>
            <input
              type="text"
              placeholder="Search projects by name, technology, or description..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e?.target?.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="w-full pl-10 pr-4 py-3 bg-input border border-border rounded-lg text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-natural"
            />
            {searchTerm && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center hover:text-primary transition-natural"
              >
                <Icon name="X" size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          {/* Sort Dropdown */}
          <div className="relative group">
            <Button
              variant="outline"
              className="flex items-center gap-2 min-w-[140px] justify-between"
            >
              <div className="flex items-center gap-2">
                <Icon name={getCurrentSortOption()?.icon} size={16} />
                <span className="hidden sm:inline">
                  {getCurrentSortOption()?.label}
                </span>
                <span className="sm:hidden">Sort</span>
              </div>
              <Icon name="ChevronDown" size={16} />
            </Button>

            <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-medium opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-natural z-10">
              <div className="py-2">
                {sortOptions?.map((option) => (
                  <button
                    key={option?.value}
                    onClick={() => onSortChange(option?.value)}
                    className={`w-full flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-natural ${
                      sortBy === option?.value
                        ? "text-primary font-medium"
                        : "text-popover-foreground"
                    }`}
                  >
                    <Icon name={option?.icon} size={16} />
                    <span>{option?.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-muted rounded-lg p-1">
            <button
              onClick={() => onViewModeChange("grid")}
              className={`p-2 rounded-md transition-natural ${
                viewMode === "grid"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title="Grid View"
            >
              <Icon name="Grid3X3" size={18} />
            </button>
            <button
              onClick={() => onViewModeChange("list")}
              className={`p-2 rounded-md transition-natural ${
                viewMode === "list"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              title="List View"
            >
              <Icon name="List" size={18} />
            </button>
          </div>
        </div>
      </div>
      {/* Search Results Info */}
      {searchTerm && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Searching for:{" "}
              <span className="font-medium text-foreground">
                "{searchTerm}"
              </span>
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onSearchChange("")}
              className="text-muted-foreground hover:text-foreground"
            >
              Clear Search
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
