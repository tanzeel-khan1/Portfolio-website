"use client";
import { useState } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaBootstrap,
} from "react-icons/fa";
import {
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiRedux,
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-500" /> },
  { name: "React", icon: <FaReact className="text-cyan-500" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-slate-900" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-teal-500" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
  { name: "Express.js", icon: <SiExpress className="text-slate-600" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
  { name: "Redux", icon: <SiRedux className="text-purple-600" /> },
  { name: "Bootstrap", icon: <FaBootstrap className="text-purple-600" /> },
  { name: "GitHub", icon: <FaGithub className="text-slate-800" /> },
];

const categories = {
  All: skills.map(({ name }) => name),
  Frontend: ["React", "Next.js", "JavaScript", "Redux", "HTML", "CSS", "Tailwind CSS", "Bootstrap"],
  Backend: ["Node.js", "Express.js", "MongoDB"],
  Tools: ["GitHub"],
};

const uses = {
  HTML: "Semantic markup", CSS: "Responsive layouts", JavaScript: "App logic",
  React: "Component design", "Next.js": "Server rendering", "Tailwind CSS": "Utility styling",
  MongoDB: "Document storage", "Express.js": "REST APIs", "Node.js": "Backend services",
  Redux: "State management", Bootstrap: "UI components", GitHub: "Version control",
};

export default function Skills({ standalone = false }) {
  const [active, setActive] = useState("All");
  const Title = standalone ? "h1" : "h2";
  return (
    <section id="skills" className="block-section">
      <div className="wrap">
        <div className="skill-head">
          <div>
            <p className="label">Expertise</p>
            <Title>My tech <em>stack.</em></Title>
          </div>
          <div role="group" aria-label="Filter technologies" className="filters">
            {Object.keys(categories).map(category => (
              <button key={category} aria-pressed={category === active}
                onClick={() => setActive(category)}>{category}</button>
            ))}
          </div>
        </div>
        <ul aria-live="polite" className="skills">
          {categories[active].map(name => (
            <li key={name}>
              <span aria-hidden="true">{skills.find(skill => skill.name === name).icon}</span>
              <div><b>{name}</b><p>{uses[name]}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
