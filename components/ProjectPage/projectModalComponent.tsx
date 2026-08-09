"use client";

import gsap from "gsap";
import { Layers, X } from "lucide-react";
import Project from "../types/project";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  

  const backdropRef = useRef(null);
  const modalRef = useRef(null);

  useGSAP(() => {
    if (!project) return;

    gsap.fromTo(
        backdropRef.current,
        {opacity: 0},
        {
            opacity: 1,
            duration: 0.25,
            ease: "power2.out"
        }
    )

    gsap.fromTo(
        modalRef.current,
        {
            opacity: 0,
            scale: 0.94,
            y: 20,
        },
        {
            opacity: 1,
            scale: 1,
            y:0,
            duration:0.25,
            ease: "power3.out",
        }
    )
  }, [project]);

  const handleClose = () => {
    const timeline = gsap.timeline({
        onComplete: onClose
    })

    timeline
        .to(modalRef.current, {
            opacity: 0,
            scale: 0.94,
            y:20,
            duration: 0.18,
            ease: "power2.in",
        })
        .to(backdropRef.current, {
            opacity:0,
            duration: 0.18,
            ease: "power2.in"
        }, "<");
  };

  if (!project) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" onWheel={(e) => e.stopPropagation()} onTouchMove={(e) => e.stopPropagation()}>
        <div ref={backdropRef} className="absolute inset-0 bg-black/55" onClick={handleClose}/>
      <Card 
      ref ={modalRef}
      className="
            relative 
            z-10 
            w-[90vw] 
            max-w-4xl 
            h-[85vh] 
            flex 
            flex-col 
            bg-background
            text-foreground
            shadow-[8px_8px_0px_#131b23]
        "
        >
        <CardHeader>
          <CardTitle className="flex justify-between">
            {project.name}
            <Button onClick={handleClose} variant="outline" size="icon" className="shrink-0 text-foreground">
                <X/>
            </Button>
          </CardTitle>
          <CardDescription>{project.description}</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 min-h-0 overflow-y-auto">
          <p>{project.content}</p>
        </CardContent>
        <CardContent>
            <p>
                Github:{" "} 
                {project.github? (<a href={project.github} target="_blank" rel="noopener noreferrer">{project.github}</a>) : ("-")}
            </p>
            <p>
                Live:{" "}
                {project.link? (<a href="{project.link}" target="_blank">{project.link}</a>) : ("-")}
            </p>
        </CardContent>
        {/* bg-[#EBEBEB] */}
        <CardFooter className="shrink-0 bg-[#EBEBEB]">
          <ul className="flex flex-wrap gap-3">
            <li>
              <Layers size={19} className="inline text-foreground" />
            </li>
            {project.technologies.map((tech, index) => (
              <li key={index}>
                <Label className="p-1 outline-dashed outline-destructive rounded-lg">
                  <span className="bg-foreground w-3 h-3 rounded-full" />
                  {tech}
                </Label>
              </li>
            ))}
          </ul>
        </CardFooter>
      </Card>
    </div>
  );
}
