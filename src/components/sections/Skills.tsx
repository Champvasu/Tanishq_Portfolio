import { Card } from "../ui/Card";
import { Code2, Database, Brain, Layers, Server } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: <Code2 className="text-primary mb-4" size={32} />,
    skills: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: <Server className="text-primary mb-4" size={32} />,
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    icon: <Database className="text-primary mb-4" size={32} />,
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "AI Integration",
    icon: <Brain className="text-primary mb-4" size={32} />,
    skills: ["OpenRouter", "Mistral", "Mixtral"],
  },
  {
    title: "Core Concepts",
    icon: <Layers className="text-primary mb-4" size={32} />,
    skills: ["System Design", "REST APIs", "JWT Auth", "RBAC", "OAuth", "DSA"],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0d131a]">
      <div className="container mx-auto px-6">
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <p className="text-muted max-w-2xl text-lg mx-auto md:mx-0">
            Specialized in modern full-stack development and AI integrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="flex flex-col text-center md:text-left">
              {category.icon}
              <h3 className="text-xl font-bold text-white mb-4">{category.title}</h3>
              <ul className="flex flex-wrap md:flex-col gap-2 md:gap-3 justify-center md:justify-start">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="text-muted font-medium flex items-center justify-center md:justify-start"
                  >
                    <span className="hidden md:inline-block w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
