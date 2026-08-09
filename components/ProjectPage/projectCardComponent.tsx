"use client";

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
import { Layers } from "lucide-react";
import { useRef } from "react";
import gsap from "gsap";

export default function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleEnter = () => {
    gsap.to(cardRef.current, {
      scale: 1.03,
      y: -4,
      duration: 0.25,
      ease: "power2.out",
      boxShadow: "10px 10px 0px #131b23",
    });
  };

  const handleLeave = () => {
    gsap.to(cardRef.current, {
      scale: 1,
      y: 0,
      duration: 0.25,
      ease: "power2.out",
      boxShadow: "6px 6px 0px #131b23",
    });
  };

  return (
    <Card
      ref={cardRef}
      onClick={onOpen}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="
                w-sm 
                m-4 
                bg-background
                text-foreground
                shadow-[6px_6px_0px_#131b23]
            "
    >
      <CardHeader>
        <CardTitle>{project.name}</CardTitle>
        <CardDescription className="line-clamp-3">
          {project.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="line-clamp-3 cursor-pointer">
        <p>{project.content}</p>
      </CardContent>
      {/* bg-[#EBEBEB] */}
      <CardFooter className="bg-[#EBEBEB]">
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
  );
}
