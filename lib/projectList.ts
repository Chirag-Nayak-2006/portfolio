import Project from "@/components/types/project"

const projects : Project[] = [
    {
        "id": "portfolio",
        "name": "Portfolio", 
        "description": "", 
        "content": "", 
        "link": "", 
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