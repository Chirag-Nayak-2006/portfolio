export default interface Project {
    id: string;
    name: string;
    description?: string;
    content?: string;
    github?: string;
    link?:string;
    technologies: string[];
}