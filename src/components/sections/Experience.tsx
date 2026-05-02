import { Card } from "../ui/Card";
import { Briefcase, Users, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Web Developer Intern",
    company: "Ethics Computer",
    period: "Feb 2026 - Apr 2026",
    highlights: [
      "Developed LeadFlow, a full-stack MERN CRM with JWT authentication and RBAC.",
      "Built optimized CRUD operations with filtering and pagination for 500+ records.",
      "Integrated AI-based lead scoring system and analytics dashboard using Chart.js."
    ]
  },
  {
    role: "Coordinator",
    company: "Training & Placement Cell, BVP Pune",
    period: "Sep 2024 - Sep 2025",
    highlights: [
      "Coordinated with HRs and managed placement drives for students.",
      "Organized recruitment events with 200+ participants.",
      "Streamlined communication between students and recruiters."
    ]
  },
  {
    role: "Technical Coordinator",
    company: "GeeksforGeeks Student Chapter",
    period: "Oct 2023 - Oct 2024",
    highlights: [
      "Organized coding sessions and technical workshops.",
      "Mentored students in DSA and web development.",
      "Improved technical engagement across campus."
    ]
  },
  {
    role: "AD Joint Secretary",
    company: "CSE-SA, BVP Pune",
    period: "Jul 2024 - Jul 2025",
    highlights: [
      "Executed technical events with 200+ participants.",
      "Collaborated with teams for event planning and execution.",
      "Managed logistics for large-scale student activities."
    ]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-background">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Experience & <span className="text-primary">Leadership</span>
          </h2>
          <p className="text-muted max-w-2xl text-lg mx-auto">
            My journey includes hands-on development experience and leadership roles in tech communities.
          </p>
        </div>

        {/* Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className="relative overflow-hidden group hover:shadow-lg transition-all duration-300"
            >
              {/* Left Border Accent */}
              <div className="absolute top-0 left-0 w-1 h-full bg-gray-800 group-hover:bg-primary transition-colors"></div>

              <div className="ml-4 p-2">

                {/* Top Row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">

                  {/* Role + Company */}
                  <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                    <Briefcase className="text-primary" size={20} />
                    {exp.role}
                    <span className="text-sm text-gray-400 font-normal ml-2">
                      @ {exp.company}
                    </span>
                  </h3>

                  {/* Date */}
                  <span className="text-sm font-medium px-3 py-1 bg-primary/10 text-primary rounded-full flex items-center gap-2 w-fit">
                    <Calendar size={14} />
                    {exp.period}
                  </span>
                </div>

                {/* Highlights */}
                <ul className="space-y-3">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-muted flex items-start gap-3">
                      <Users className="text-gray-500 mt-1 flex-shrink-0" size={16} />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}