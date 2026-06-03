import senseDose from "./SenseDose.png";
import swasthAI from "./SWASTHAi.png";
import React from "react";

export const projectData = [
  {
    id: 1,
    title: "Sense Dose",
    image: senseDose,
    description: `
      Built a smart wearable drug-delivery system using AI and sensor data. The device can monitor body vitals in real time and provide adaptive micro-dosing with safety caps, cooldown mechanisms, and fail-safe controls. Users can track medication status and health metrics through a live monitoring dashboard.
    `,
    stack: ["React", "Node.js", "IoT", "AI"],
    codeLink: "https://github.com/Md-Kaif07/Sense-Dose",
  },

  {
    id: 2,
    title: "Swasth AI",
    image: swasthAI,
    description: `
      Built an AI-powered mental health assistance platform with a multilingual chatbot supporting Indian regional languages. Integrated computer vision using live camera feeds for facial emotion and stress analysis, along with sensor-based hardware for real-time physiological monitoring. The system detects mental health anomalies, generates instant alerts, and provides patient insights through a unified monitoring dashboard.
    `,
    stack: ["React", "AI", "Computer Vision", "IoT"],
    codeLink: "https://hackshastra-final-day.vercel.app/",
  },
];

//Reusable Card Component

export function ProjectCard({ project }) {
  return (
    <div className="bg-[#0f1a2b] w-full rounded-xl shadow-lg border border-gray-700 p-3 hover:scale-[1.01] transition-transform duration-200">
      <div className="w-full h-40 bg-[#132238] rounded-lg overflow-hidden flex items-center justify-center mb-3">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5">
        <h2 className="text-lg font-semibold mb-2">{project.title}</h2>
        <p className="text-sm text-gray-300 leading-relaxed mb-3 text-justify">
          {project.description}
        </p>
        <p className="font-semibold text-sm mb-1">Stack</p>

        <div className="flex gap-2 mb-3">
          {project.stack.map((tech, index) => (
            <span
              key={index}
              className="bg-[#1f2d40]  px-2 py-1 rounded text-xs"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* className="bg-stone-700 px-4 py-1 rounded text-sm hover:bg-stone-800" */}

        <div className="flex gap-3">
          <button
            className="bg-stone-700 px-4 py-1 rounded text-sm hover:bg-stone-800"
            onClick={() => {
              window.open(project.codeLink, "_blank");
            }}
          >
            Visit site / Source Code
          </button>
        </div>
      </div>
    </div>
  );
}
