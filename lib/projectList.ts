import Project from "@/components/types/project"

const projects : Project[] = [
    {
        "id": "portfolio",
        "name": "Personal Portfolio", 
        "description": "An interactive portfolio built around mathematics, computing, and experimentation with modern web technologies.", 
        "content": "A personal portfolio website built with Next.js, React, Tailwind CSS, and GSAP. The site uses custom animated interfaces, responsive project cards, and interactive project modals to present my work without relying on static layouts. The project also serves as a space to explore WebGL and Three.js, with plans for a persistent particle system that can transition between waves, geometric forms, and text through user interaction and scrolling. The particle system will be implemented using custom shaders and GPU-based animation.", 
        "github": "https://github.com/Chirag-Nayak-2006/portfolio", 
        "technologies":[ 
            "Next.js", 
            "GSAP", 
            "React", 
            "tailwindcss", 
            "HTML"
        ]
    },
    {
        "id": "linear-algebra-library",
        "name": "Linear Algebra Library",
        "description": "A Python library implementing core linear algebra structures and algorithms from scratch.",
        "content": 
        "Built a lightweight linear algebra library featuring immutable Vectors and Matrices, mutable internal matrix representations for computational algorithms, LinearMaps, Bases, matrix operations, PLU decomposition, determinants, inverses, RREF, and coordinate transformations. Implemented the underlying mathematical algorithms from scratch while applying object-oriented design, type hinting, validation, and modular internal abstractions to create a reusable library.",
        "technologies": [
            "Python", 
            "Linear Algebra", 
            "Object-Oriented Programming", 
            "Algorithms", 
            "pytest"
        ],
        "github": "https://github.com/Chirag-Nayak-2006/linear-algebra-library",
    },
    
    
]

export default projects;