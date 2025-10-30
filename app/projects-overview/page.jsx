import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/ui/Header";
import Icon from "../../components/AppIcon";
import Button from "../../components/ui/Button";
import ProjectCard from "./components/ProjectCard";
import FilterPanel from "./components/FilterPanel";
import SearchBar from "./components/SearchBar";
import ProjectStats from "./components/ProjectStats";
import TechnologyCloud from "./components/TechnologyCloud";

const ProjectsOverview = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState("grid");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    status: "all",
    technologies: [],
    priority: "all",
    teamSize: "all",
  });

  // Mock project data
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform Redesign",
      description:
        "Complete overhaul of the existing e-commerce platform with modern UI/UX design, improved performance, and enhanced user experience. Implementing advanced filtering, search functionality, and mobile-first responsive design.",
      image: "https://images.unsplash.com/photo-1635405074683-96d6921a2a68",
      imageAlt:
        "Modern e-commerce website interface displayed on laptop screen with shopping cart and product grid",
      status: "in-progress",
      priority: "high",
      progress: 75,
      timeline: "Mar 2024 - Jun 2024",
      teamSize: 5,
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "MongoDB",
      ],
      teamMembers: [
        {
          id: 1,
          name: "Sarah Chen",
          avatar: "https://images.unsplash.com/photo-1560859389-c4fb2bd88016",
          avatarAlt:
            "Professional headshot of Asian woman with shoulder-length black hair in white blouse",
        },
        {
          id: 2,
          name: "Michael Rodriguez",
          avatar:
            "https://images.unsplash.com/photo-1596717951382-a3cbbdd4b8fd",
          avatarAlt:
            "Professional headshot of Hispanic man with short dark hair in navy blazer",
        },
        {
          id: 3,
          name: "Emily Johnson",
          avatar:
            "https://images.unsplash.com/photo-1655915383151-e6e0460617b4",
          avatarAlt:
            "Professional headshot of Caucasian woman with blonde hair in light blue shirt",
        },
      ],

      createdAt: new Date("2024-03-15"),
    },
    {
      id: 2,
      title: "Healthcare Management System",
      description:
        "Comprehensive healthcare management platform for clinics and hospitals. Features include patient records, appointment scheduling, billing integration, and real-time communication between healthcare providers.",
      image: "https://images.unsplash.com/photo-1666214280577-5f90bc36be92",
      imageAlt:
        "Healthcare professional using tablet device in modern medical office with patient charts",
      status: "completed",
      priority: "high",
      progress: 100,
      timeline: "Jan 2024 - Mar 2024",
      teamSize: 6,
      technologies: [
        "Vue.js",
        "TypeScript",
        "PostgreSQL",
        "Express",
        "Tailwind CSS",
      ],
      teamMembers: [
        {
          id: 4,
          name: "David Kim",
          avatar:
            "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
          avatarAlt:
            "Professional headshot of Asian man with glasses and dark hair in gray suit",
        },
        {
          id: 5,
          name: "Lisa Thompson",
          avatar:
            "https://images.unsplash.com/photo-1700560970703-82fd3150d5ac",
          avatarAlt:
            "Professional headshot of Caucasian woman with curly brown hair in black blazer",
        },
      ],

      createdAt: new Date("2024-01-10"),
    },
    {
      id: 3,
      title: "Real Estate Portal",
      description:
        "Modern real estate platform with advanced search filters, virtual tours, mortgage calculator, and agent communication system. Includes both web and mobile applications with synchronized data.",
      image: "https://images.unsplash.com/photo-1588310255035-29b0cafa7fcf",
      imageAlt:
        "Modern luxury home exterior with large windows and landscaped front yard",
      status: "in-progress",
      priority: "medium",
      progress: 45,
      timeline: "Apr 2024 - Aug 2024",
      teamSize: 4,
      technologies: [
        "React",
        "Next.js",
        "Firebase",
        "Tailwind CSS",
        "TypeScript",
      ],
      teamMembers: [
        {
          id: 6,
          name: "Alex Martinez",
          avatar:
            "https://images.unsplash.com/photo-1542393881816-df51684879df",
          avatarAlt:
            "Professional headshot of Hispanic man with beard and dark hair in white shirt",
        },
        {
          id: 7,
          name: "Rachel Green",
          avatar:
            "https://images.unsplash.com/photo-1672867209978-1183d00d4714",
          avatarAlt:
            "Professional headshot of Caucasian woman with long brown hair in navy blazer",
        },
      ],

      createdAt: new Date("2024-04-01"),
    },
    {
      id: 4,
      title: "Educational Learning Platform",
      description:
        "Interactive online learning platform with video courses, quizzes, progress tracking, and certification system. Supports multiple learning paths and adaptive content delivery based on user performance.",
      image: "https://images.unsplash.com/photo-1731149791510-76f2c2d58052",
      imageAlt:
        "Students collaborating around laptop computer in modern classroom setting",
      status: "planning",
      priority: "medium",
      progress: 15,
      timeline: "May 2024 - Sep 2024",
      teamSize: 3,
      technologies: ["React", "Node.js", "MongoDB", "GraphQL", "Tailwind CSS"],
      teamMembers: [
        {
          id: 8,
          name: "James Wilson",
          avatar:
            "https://images.unsplash.com/photo-1663720527180-4c60a78fe3b7",
          avatarAlt:
            "Professional headshot of African American man with short hair in dark suit",
        },
        {
          id: 9,
          name: "Sophie Anderson",
          avatar:
            "https://images.unsplash.com/photo-1661435804997-02037e923b63",
          avatarAlt:
            "Professional headshot of Caucasian woman with straight blonde hair in white top",
        },
      ],

      createdAt: new Date("2024-05-01"),
    },
    {
      id: 5,
      title: "Restaurant Management System",
      description:
        "Complete restaurant management solution including POS system, inventory management, staff scheduling, customer reservations, and analytics dashboard for restaurant owners and managers.",
      image: "https://images.unsplash.com/photo-1716539462427-04897bcc64e9",
      imageAlt:
        "Elegant restaurant interior with wooden tables and warm lighting",
      status: "completed",
      priority: "low",
      progress: 100,
      timeline: "Dec 2023 - Feb 2024",
      teamSize: 4,
      technologies: [
        "Angular",
        "TypeScript",
        "PostgreSQL",
        "Node.js",
        "Tailwind CSS",
      ],
      teamMembers: [
        {
          id: 10,
          name: "Maria Garcia",
          avatar:
            "https://images.unsplash.com/photo-1721294928128-f6c2d1d2281d",
          avatarAlt:
            "Professional headshot of Hispanic woman with long dark hair in red blouse",
        },
        {
          id: 11,
          name: "Tom Brown",
          avatar:
            "https://images.unsplash.com/photo-1723607528434-21cde67167c4",
          avatarAlt:
            "Professional headshot of Caucasian man with brown hair and beard in blue shirt",
        },
      ],

      createdAt: new Date("2023-12-01"),
    },
    {
      id: 6,
      title: "Fitness Tracking Mobile App",
      description:
        "Cross-platform mobile application for fitness tracking with workout plans, nutrition logging, progress analytics, and social features for community engagement and motivation.",
      image: "https://images.unsplash.com/photo-1580983693000-5654250f64d1",
      imageAlt:
        "Person using smartphone fitness app while exercising in modern gym",
      status: "on-hold",
      priority: "low",
      progress: 30,
      timeline: "Feb 2024 - Jun 2024",
      teamSize: 2,
      technologies: ["React Native", "Firebase", "TypeScript", "Node.js"],
      teamMembers: [
        {
          id: 12,
          name: "Kevin Lee",
          avatar:
            "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
          avatarAlt:
            "Professional headshot of Asian man with short black hair in gray sweater",
        },
      ],

      createdAt: new Date("2024-02-15"),
    },
  ];

  // Filter and search logic
  const filteredProjects = useMemo(() => {
    let filtered = projects;

    // Apply search filter
    if (searchTerm) {
      filtered = filtered?.filter(
        (project) =>
          project?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
          project?.description
            ?.toLowerCase()
            ?.includes(searchTerm?.toLowerCase()) ||
          project?.technologies?.some((tech) =>
            tech?.toLowerCase()?.includes(searchTerm?.toLowerCase())
          )
      );
    }

    // Apply status filter
    if (filters?.status && filters?.status !== "all") {
      filtered = filtered?.filter(
        (project) => project?.status === filters?.status
      );
    }

    // Apply technology filter
    if (filters?.technologies && filters?.technologies?.length > 0) {
      filtered = filtered?.filter((project) =>
        filters?.technologies?.some((tech) =>
          project?.technologies?.includes(tech)
        )
      );
    }

    // Apply priority filter
    if (filters?.priority && filters?.priority !== "all") {
      filtered = filtered?.filter(
        (project) => project?.priority === filters?.priority
      );
    }

    // Apply team size filter
    if (filters?.teamSize && filters?.teamSize !== "all") {
      filtered = filtered?.filter((project) => {
        const size = project?.teamSize;
        switch (filters?.teamSize) {
          case "1-2":
            return size >= 1 && size <= 2;
          case "3-5":
            return size >= 3 && size <= 5;
          case "6+":
            return size >= 6;
          default:
            return true;
        }
      });
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "name-asc":
          return a?.title?.localeCompare(b?.title);
        case "name-desc":
          return b?.title?.localeCompare(a?.title);
        case "progress":
          return b?.progress - a?.progress;
        case "priority":
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder?.[b?.priority] - priorityOrder?.[a?.priority];
        default:
          return 0;
      }
    });

    return filtered;
  }, [projects, searchTerm, filters, sortBy]);

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: value,
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      status: "all",
      technologies: [],
      priority: "all",
      teamSize: "all",
    });
    setSearchTerm("");
  };

  const handleTechnologyFilter = (technology) => {
    const currentTech = filters?.technologies || [];
    const newTech = currentTech?.includes(technology)
      ? currentTech?.filter((t) => t !== technology)
      : [...currentTech, technology];

    handleFilterChange("technologies", newTech);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="text-center mb-12">
              <h1 className="font-heading font-bold text-4xl lg:text-5xl text-foreground mb-4">
                Our Project Portfolio
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
                Explore our comprehensive collection of web development
                projects. From e-commerce platforms to healthcare systems,
                discover how we transform ideas into digital solutions through
                transparent development processes and collaborative teamwork.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  className="bg-primary hover:bg-primary/90"
                >
                  <Icon name="Plus" size={16} className="mr-2" />
                  Start New Project
                </Button>
                <Link to="/process-methodology">
                  <Button variant="outline">
                    <Icon name="GitBranch" size={16} className="mr-2" />
                    View Our Process
                  </Button>
                </Link>
              </div>
            </div>

            {/* Project Stats */}
            <ProjectStats
              projects={projects}
              filteredProjects={filteredProjects}
            />
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                <FilterPanel
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  isOpen={isFilterOpen}
                  onToggle={() => setIsFilterOpen(!isFilterOpen)}
                />

                <div className="hidden lg:block">
                  <TechnologyCloud
                    projects={projects}
                    onTechnologyFilter={handleTechnologyFilter}
                  />
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3 space-y-6">
                {/* Search and Controls */}
                <SearchBar
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  onSortChange={setSortBy}
                  sortBy={sortBy}
                  viewMode={viewMode}
                  onViewModeChange={setViewMode}
                />

                {/* Mobile Technology Cloud */}
                <div className="lg:hidden">
                  <TechnologyCloud
                    projects={projects}
                    onTechnologyFilter={handleTechnologyFilter}
                  />
                </div>

                {/* Results Header */}
                <div className="flex items-center justify-between">
                  <h2 className="font-heading font-semibold text-xl text-foreground">
                    {filteredProjects?.length === projects?.length
                      ? `All Projects (${projects?.length})`
                      : `Filtered Results (${filteredProjects?.length} of ${projects?.length})`}
                  </h2>

                  {(searchTerm ||
                    filters?.status !== "all" ||
                    filters?.technologies?.length > 0 ||
                    filters?.priority !== "all" ||
                    filters?.teamSize !== "all") && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleClearFilters}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <Icon name="X" size={16} className="mr-2" />
                      Clear All Filters
                    </Button>
                  )}
                </div>

                {/* Projects Grid/List */}
                {filteredProjects?.length > 0 ? (
                  <div
                    className={
                      viewMode === "grid"
                        ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                        : "space-y-4"
                    }
                  >
                    {filteredProjects?.map((project) => (
                      <ProjectCard
                        key={project?.id}
                        project={project}
                        viewMode={viewMode}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                      <Icon
                        name="Search"
                        size={32}
                        className="text-muted-foreground"
                      />
                    </div>
                    <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
                      No Projects Found
                    </h3>
                    <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                      We couldn't find any projects matching your current
                      filters. Try adjusting your search criteria or clearing
                      the filters.
                    </p>
                    <Button variant="outline" onClick={handleClearFilters}>
                      <Icon name="RotateCcw" size={16} className="mr-2" />
                      Reset Filters
                    </Button>
                  </div>
                )}

                {/* Load More (Future Enhancement) */}
                {filteredProjects?.length > 0 &&
                  filteredProjects?.length >= 6 && (
                    <div className="text-center pt-8">
                      <Button variant="outline" className="animate-grow">
                        <Icon name="ChevronDown" size={16} className="mr-2" />
                        Load More Projects
                      </Button>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-primary to-accent py-16">
          <div className="max-w-4xl mx-auto px-4 lg:px-6 text-center">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Join our growing list of successful projects. Let's collaborate to
              bring your vision to life with our transparent development process
              and expert team.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 animate-grow"
              >
                <Icon name="MessageCircle" size={18} className="mr-2" />
                Start Discussion
              </Button>
              <Link to="/team-collective">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-primary animate-grow"
                >
                  <Icon name="Users" size={18} className="mr-2" />
                  Meet Our Team
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ProjectsOverview;
