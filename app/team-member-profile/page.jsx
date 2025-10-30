import React, { useState } from "react";
import Header from "../../components/ui/Header";
import ProfileHeader from "./components/ProfileHeader";
import SkillsRadarChart from "./components/SkillsRadarChart";
import ProjectContributionTimeline from "./components/ProjectContributionTimeline";
import ExpertiseEndorsements from "./components/ExpertiseEndorsements";
import PersonalBlogSection from "./components/PersonalBlogSection";
import SocialMediaLinks from "./components/SocialMediaLinks";
import CertificationsDisplay from "./components/CertificationsDisplay";
import CollaborationOpportunities from "./components/CollaborationOpportunities";
import Icon from "../../components/AppIcon";
import Button from "../../components/ui/Button";

const TeamMemberProfile = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock member data
  const memberData = {
    id: 1,
    name: "Sarah Chen",
    role: "Senior Full-Stack Developer & UI/UX Specialist",
    avatar: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
    avatarAlt:
      "Professional headshot of Asian woman with shoulder-length black hair wearing navy blazer, smiling confidently at camera",
    bio: "Passionate developer with 6+ years of experience creating seamless user experiences and robust backend systems. Specializes in React ecosystem and modern web technologies.",
    stats: {
      projectsCompleted: 24,
      yearsExperience: 6,
      teamCollaborations: 18,
      mentoringSessions: 45,
    },
  };

  // Mock skills data for radar chart
  const skillsData = [
    { skill: "React/Next.js", level: 95 },
    { skill: "Node.js", level: 88 },
    { skill: "TypeScript", level: 92 },
    { skill: "UI/UX Design", level: 85 },
    { skill: "Database Design", level: 78 },
    { skill: "DevOps", level: 72 },
    { skill: "Mobile Dev", level: 68 },
    { skill: "Testing", level: 82 },
  ];

  // Mock project contributions
  const contributionsData = [
    {
      id: 1,
      project: "E-commerce Platform Redesign",
      role: "Lead Frontend Developer",
      description:
        "Led the complete UI overhaul using React 18 and implemented advanced state management with Redux Toolkit. Improved user engagement by 40%.",
      date: "Oct 2024",
      status: "completed",
      technologies: ["React", "Redux", "Tailwind CSS", "Framer Motion"],
    },
    {
      id: 2,
      project: "Healthcare Dashboard",
      role: "Full-Stack Developer",
      description:
        "Built comprehensive patient management system with real-time data visualization and secure authentication.",
      date: "Sep 2024",
      status: "in-progress",
      technologies: ["Next.js", "PostgreSQL", "Chart.js", "JWT"],
    },
    {
      id: 3,
      project: "Mobile Banking App",
      role: "UI/UX Developer",
      description:
        "Designed and implemented responsive mobile-first interface with advanced security features and biometric authentication.",
      date: "Aug 2024",
      status: "completed",
      technologies: ["React Native", "TypeScript", "Expo", "Styled Components"],
    },
  ];

  // Mock endorsements
  const endorsementsData = [
    {
      id: 1,
      endorserName: "Michael Rodriguez",
      endorserRole: "Project Manager",
      endorserAvatar:
        "https://images.unsplash.com/photo-1588178457501-31b7688a41a0",
      endorserAvatarAlt:
        "Professional headshot of Hispanic man with short dark hair in navy suit smiling at camera",
      rating: 5,
      comment:
        "Sarah's attention to detail and ability to translate complex requirements into intuitive user interfaces is exceptional. Her React expertise saved our project timeline.",
      skills: ["React", "UI/UX", "Problem Solving"],
    },
    {
      id: 2,
      endorserName: "Emily Watson",
      endorserRole: "Senior Designer",
      endorserAvatar:
        "https://images.unsplash.com/photo-1714974528915-4c74c4c0bb27",
      endorserAvatarAlt:
        "Professional headshot of blonde woman in white blouse smiling warmly at camera in office setting",
      rating: 5,
      comment:
        "Working with Sarah on the healthcare dashboard was amazing. She bridges the gap between design and development perfectly.",
      skills: ["Collaboration", "Design Systems", "Frontend"],
    },
  ];

  // Mock blog articles
  const articlesData = [
    {
      id: 1,
      title: "Building Accessible React Components: A Comprehensive Guide",
      excerpt:
        "Learn how to create inclusive web experiences with proper ARIA labels, keyboard navigation, and screen reader support...",
      thumbnail: "https://images.unsplash.com/photo-1714599011263-a2605fc2b94f",
      thumbnailAlt:
        "Close-up of computer screen showing colorful code syntax highlighting in development environment",
      publishDate: "Oct 15, 2024",
      views: "2.3k",
      comments: "18",
      tags: ["React", "Accessibility", "Web Development"],
    },
    {
      id: 2,
      title: "State Management Patterns in Modern React Applications",
      excerpt:
        "Comparing Redux Toolkit, Zustand, and Context API for different use cases and application scales...",
      thumbnail: "https://images.unsplash.com/photo-1733295928625-439a9692ba63",
      thumbnailAlt:
        "Abstract visualization of connected nodes and data flow patterns on dark background representing state management",
      publishDate: "Oct 8, 2024",
      views: "1.8k",
      comments: "12",
      tags: ["React", "State Management", "Redux"],
    },
  ];

  // Mock social links
  const socialLinksData = [
    { platform: "GitHub", url: "https://github.com/sarahchen" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/sarahchen" },
    { platform: "Twitter", url: "https://twitter.com/sarahchen_dev" },
    { platform: "Dribbble", url: "https://dribbble.com/sarahchen" },
    { platform: "Website", url: "https://sarahchen.dev" },
    { platform: "Email", url: "mailto:sarah@daffodilteam.com" },
  ];

  // Mock certifications
  const certificationsData = [
    {
      id: 1,
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      issueDate: "Mar 2024",
      expiryDate: "Mar 2027",
      badgeImage:
        "https://images.unsplash.com/photo-1669865015890-4dbd855de0f7",
      badgeImageAlt:
        "AWS certification badge with cloud icon and official Amazon Web Services branding",
      verified: true,
    },
    {
      id: 2,
      name: "Google UX Design Professional Certificate",
      issuer: "Google Career Certificates",
      issueDate: "Jan 2024",
      expiryDate: null,
      badgeImage:
        "https://images.unsplash.com/photo-1678483789111-3a04c4628bd6",
      badgeImageAlt:
        "Google UX Design certificate badge with colorful Google logo and design elements",
      verified: true,
    },
  ];

  // Mock collaboration opportunities
  const opportunitiesData = [
    {
      id: 1,
      title: "React Native Mobile App Development",
      type: "Cross-platform Project",
      description:
        "Looking for React expertise to help build a fintech mobile application with advanced security features.",
      urgency: "high",
      duration: "3-4 months",
      teamSize: 5,
      requiredSkills: ["React Native", "TypeScript", "Security", "Fintech"],
    },
    {
      id: 2,
      title: "Design System Architecture",
      type: "Internal Initiative",
      description:
        "Collaborate on building a comprehensive design system for our growing product suite.",
      urgency: "medium",
      duration: "2-3 months",
      teamSize: 3,
      requiredSkills: ["Design Systems", "React", "Storybook", "Documentation"],
    },
  ];

  const tabs = [
    { id: "overview", label: "Overview", icon: "User" },
    { id: "projects", label: "Projects", icon: "FolderOpen" },
    { id: "skills", label: "Skills & Endorsements", icon: "Award" },
    { id: "articles", label: "Articles", icon: "FileText" },
    { id: "collaborate", label: "Collaborate", icon: "Users" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Profile Header */}
          <ProfileHeader member={memberData} />

          {/* Navigation Tabs */}
          <div className="mt-8 border-b border-border">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-natural ${
                    activeTab === tab?.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="mt-8">
            {activeTab === "overview" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <SkillsRadarChart skills={skillsData} />
                  <ProjectContributionTimeline
                    contributions={contributionsData}
                  />
                </div>
                <div className="space-y-8">
                  <SocialMediaLinks socialLinks={socialLinksData} />
                  <CertificationsDisplay certifications={certificationsData} />
                </div>
              </div>
            )}

            {activeTab === "projects" && (
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                <div className="xl:col-span-2">
                  <ProjectContributionTimeline
                    contributions={contributionsData}
                  />
                </div>
                <div>
                  <SkillsRadarChart skills={skillsData} />
                </div>
              </div>
            )}

            {activeTab === "skills" && (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                <SkillsRadarChart skills={skillsData} />
                <ExpertiseEndorsements endorsements={endorsementsData} />
              </div>
            )}

            {activeTab === "articles" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <PersonalBlogSection articles={articlesData} />
                </div>
                <div className="space-y-8">
                  <SocialMediaLinks socialLinks={socialLinksData} />
                  <div className="bg-card rounded-lg p-6 border border-border shadow-soft">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Writing Stats
                    </h3>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Total Articles
                        </span>
                        <span className="font-medium">24</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Total Views
                        </span>
                        <span className="font-medium">45.2k</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Avg. Reading Time
                        </span>
                        <span className="font-medium">8 min</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "collaborate" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <CollaborationOpportunities
                    opportunities={opportunitiesData}
                  />
                </div>
                <div className="space-y-8">
                  <div className="bg-card rounded-lg p-6 border border-border shadow-soft">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Availability
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">
                          Current Status
                        </span>
                        <span className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                          <span className="text-sm font-medium text-success">
                            Available
                          </span>
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Weekly Capacity
                        </span>
                        <span className="font-medium">25 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          Preferred Projects
                        </span>
                        <span className="font-medium">Frontend & UX</span>
                      </div>
                    </div>
                    <Button variant="default" fullWidth className="mt-4">
                      Schedule Meeting
                    </Button>
                  </div>
                  <SocialMediaLinks socialLinks={socialLinksData} />
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeamMemberProfile;
