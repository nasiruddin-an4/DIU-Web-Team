"use client";

import Image from "next/image";
import Link from "next/link";
import Slider from "react-slick";
import projects from "../data/projects.json";

const getStatusEmoji = (status) => {
  switch (status) {
    case "Completed":
      return "";
    case "In Progress":
      return "";
    case "Planning":
      return "";
    default:
      return "";
  }
};

const getStatusGradient = (status) => {
  switch (status) {
    case "Completed":
      return "bg-gradient-to-r from-emerald-500 to-green-600";
    case "In Progress":
      return "bg-gradient-to-r from-blue-500 to-indigo-600";
    case "Planning":
      return "bg-gradient-to-r from-amber-500 to-orange-600";
    default:
      return "bg-gradient-to-r from-gray-500 to-slate-600";
  }
};

export default function ProjectStatusCards() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    cssEase: "cubic-bezier(0.4, 0, 0.2, 1)",
    arrows: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: 2, arrows: true },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, arrows: false },
      },
    ],
    appendDots: (dots) => (
      <div style={{ bottom: "-40px" }}>
        <ul className="flex justify-center gap-2"> {dots} </ul>
      </div>
    ),
    customPaging: () => (
      <div className="w-3 h-3 rounded-full bg-gray-300 hover:bg-brandblue transition-all duration-300 cursor-pointer" />
    ),
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-0">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12 gap-5">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold text-brandblue mb-2">
              Active Work Streams
            </h2>
            <p className="text-gray-600 text-sm lg:text-base">
              Track progress across all ongoing projects
            </p>
          </div>
          <Link
            href="/projects-overview"
            className="group flex items-center gap-2 px-6 py-3 bg-white border border-brandblue text-brandblue rounded-full hover:bg-brandblue hover:text-white transition-all duration-300 shadow-sm hover:shadow-md font-medium"
          >
            View All Projects
            <svg
              className="w-4 h-4 group-hover:translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>

        {/* Carousel */}
        <div className="pb-12">
          <Slider {...sliderSettings}>
            {projects.map((project) => (
              <div key={project.id} className="px-4 py-10">
                <Link
                  href="/project-detail"
                  className="group block rounded-xl shadow hover:shadow-md overflow-hidden transition-all duration-500 bg-white"
                >
                  {/* Enhanced Image with Overlay */}
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Enhanced Status Badge */}
                    <span
                      className={`absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-semibold text-white backdrop-blur-sm ${getStatusGradient(
                        project.status
                      )} shadow-lg transform group-hover:scale-105 transition-transform duration-300`}
                    >
                      {getStatusEmoji(project.status)} {project.status}
                    </span>
                  </div>

                  {/* Enhanced Content */}
                  <div className="p-6">
                    {/* Title & Client */}
                    <div className="mb-4">
                      <h3 className="text-xl lg:text-2xl font-bold text-brandblue mb-2 group-hover:text-brandblue transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-sm text-gray-500 flex items-center gap-2">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                          />
                        </svg>
                        {project.client}
                      </p>
                    </div>

                    {/* Enhanced Team Avatars */}
                    {/* <div className="flex items-center gap-3 mb-5">
                      <span className="text-sm font-medium text-gray-600">
                        Team:
                      </span>
                      <div className="flex -space-x-3">
                        {project.team.map((member, idx) => (
                          <div
                            key={idx}
                            className="relative group/avatar"
                            title={member.name}
                          >
                            <Image
                              src={member.avatar}
                              alt={member.name}
                              width={40}
                              height={40}
                              className="rounded-full border-3 border-white shadow-md hover:scale-110 hover:z-10 transition-transform duration-300 cursor-pointer"
                            />
                          </div>
                        ))}
                      </div>
                    </div> */}

                    {/* Enhanced Technologies */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 text-brandblue text-xs rounded-lg font-semibold border border-blue-100 hover:border-brandblue transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs rounded-lg font-semibold">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Enhanced Due Date */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                          />
                        </svg>
                        <span className="font-medium">{project.dueDate}</span>
                      </div>
                      <div className="text-brandblue font-medium text-sm group-hover:translate-x-1 transition-transform duration-300">
                        View Details →
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      <style jsx global>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }

        /* Custom Slick Arrow Styles */
        .slick-prev,
        .slick-next {
          width: 48px !important;
          height: 48px !important;
          z-index: 10 !important;
          border-radius: 50% !important;
          background: #1e40af !important;
          transition: all 0.3s ease !important;
        }

        .slick-prev {
          left: -60px !important;
        }

        .slick-next {
          right: -60px !important;
        }

        .slick-dots li button:before {
          font-size: 12px !important;
          opacity: 0 !important;
        }

        .slick-dots li.slick-active div {
          background: #1e40af !important;
          width: 32px !important;
          border-radius: 6px !important;
        }

        @media (max-width: 768px) {
          .slick-prev {
            left: 10px !important;
          }
          .slick-next {
            right: 10px !important;
          }
        }
      `}</style>
    </section>
  );
}
