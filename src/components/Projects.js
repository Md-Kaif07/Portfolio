import { ProjectCard, projectData } from "./CardContainer";
import DiceProject from "./SenseDose.png"

function Projects() {
  return(
  <div id="projects" className=" text-white py-10">
  <h1 className="text-3xl font-bold text-center mb-10">Projects</h1>

  <div className="w-6/12 mx-auto grid md:grid-cols-2  gap-20">
    {projectData.map((item)=> (
      <ProjectCard key={item.id} project = {item} />
    ))}
  </div>

  </div>
)}

export default Projects;