"use client";

import { useState } from "react";
import projects from "@/lib/projectList";
import ProjectCard from "@/components/ProjectPage/projectCardComponent";
import Project from "../types/project";
import ProjectModal from "../ProjectPage/projectModalComponent";

export default function ProjectsComponent() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    return (
        <>
        <section id="projects" className="pb-10">
                <ul className="flex flex-wrap">
                {projects.map((project) => (
                    <li key={project.id}>
                    
                        <ProjectCard project={project} onOpen={() => setSelectedProject(project)}/>
               
                    </li>
                ))}
                </ul>
        </section>
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        </>
    )
}