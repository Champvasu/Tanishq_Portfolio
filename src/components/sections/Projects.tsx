import { Card } from "../ui/Card";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

const projects = [
  {
    title: "HireSense AI",
    description:
      "AI-powered platform that analyzes internship listings using LLMs to generate fraud-risk trust scores. Features a real-time recruiter-student workflow system with role-based access.",
    tech: ["Next.js", "MongoDB", "OAuth", "RBAC", "LLMs"],
    github: "https://github.com/Champvasu/HireSense-AI"
  },
  {
    title: "VibeKit Studio – No-Code Page Builder",
    description: "Developed a full-stack no-code page builder with dynamic component rendering, live preview, and shareable links. Built REST APIs with JWT authentication and optimized state management for real-time editing experience.",
    tech: ["Next.js", "MongoDB", "Node.js", "JWT", "REST API"],
    github: "https://github.com/Champvasu/VibeKit"
  },
  {
    title: "AI Energy Optimizer",
    description:
      "Smart energy optimization system using occupancy detection and weather analytics. Achieved 15% reduction in energy usage through automated HVAC and lighting control.",
    tech: ["Python", "IoT", "Data Analytics", "Machine Learning"],
    github: "https://github.com/Champvasu/AI-Energy-Optimizer"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted max-w-2xl text-lg">
            A selection of my work focused on scalable systems, AI integration, and developer tools.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="flex flex-col h-full hover:shadow-lg transition-all duration-300"
            >
              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-muted flex-grow mb-6">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-gray-800 text-gray-300 text-xs font-medium rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-800/50">

                {/* GitHub */}
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    className="text-muted hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium"
                  >
                    <FaGithub size={16} />
                    Code
                  </Link>
                )}



              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}