export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "foodgo-app",
    name: "FoodGo App",
    description: "A mobile food ordering application built using Flutter.",
  },
  {
    slug: "pet-records-management",
    name: "Pet Records Management",
    description: "A web application for managing pet information and records.",
  },
  {
    slug: "personal-portfolio-website",
    name: "Personal Portfolio Website",
    description: "A personal website built using Next.js and Tailwind CSS.",
  },
];
