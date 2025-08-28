/**
 * @file src/lib/resume-data.ts
 * @description This file contains the static data for the resume.
 * In a real-world application, this data might come from a CMS or a database.
 */
export const resumeData = {
  /**
   * Personal information for the resume header.
   */
  personalInfo: {
    name: "David Gutierrez",
    title: "Desarrollador Full-Stack",
    email: "david1515.org@gmail.com",
    phone: "+57 3135029827",
    location: "Rionegro-Antioquia, Colombia",
    avatar: "https://picsum.photos/128/128",
    dataAiHint: "man portrait",
    summary:
      "Desarrollador Full-Stack apasionado con 5 años de experiencia en la creación de aplicaciones web robustas y escalables. Experto en el ecosistema de JavaScript, con un fuerte enfoque en React, Node.js y soluciones en la nube. Busco resolver problemas complejos y entregar productos de alta calidad.",
    socials: {
      linkedin: "https://linkedin.com/in/carlossanchez",
      github: "https://github.com/carlossanchez",
      website: "https://carlossanchez.dev",
    },
  },
  /**
   * Work experience details.
   */
  experience: [
    {
      title: "Desarrollador de Software Senior",
      company: "Innovatech Solutions",
      startDate: "Ene 2021",
      endDate: "Presente",
      description: [
        "Lideré el desarrollo del front-end para una nueva plataforma SaaS utilizando React y TypeScript.",
        "Diseñé e implementé APIs RESTful con Node.js y Express, mejorando el rendimiento en un 20%.",
        "Colaboré en un equipo ágil para entregar nuevas características y corregir errores.",
        "Mentoricé a desarrolladores junior, fomentando las mejores prácticas de codificación.",
      ],
    },
    {
      title: "Desarrollador Web",
      company: "Digital Creations",
      startDate: "Jun 2018",
      endDate: "Dic 2020",
      description: [
        "Desarrollé y mantuve sitios web de comercio electrónico para varios clientes.",
        "Trabajé con PHP, WordPress y JavaScript para crear soluciones personalizadas.",
        "Optimicé la velocidad de carga de las páginas, lo que resultó en una mejor experiencia de usuario.",
      ],
    },
  ],
  /**
   * Educational background.
   */
  education: [
    {
      institution: "Universidad Politécnica de Madrid",
      degree: "Máster en Ingeniería de Software",
      startDate: "2017",
      endDate: "2018",
    },
    {
      institution: "Universidad Complutense de Madrid",
      degree: "Grado en Ingeniería Informática",
      startDate: "2013",
      endDate: "2017",
    },
  ],
  /**
   * List of technical and soft skills.
   */
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Docker",
    "AWS",
    "HTML5 & CSS3",
    "Git",
    "Metodologías Ágiles",
    "REST APIs",
  ],
  /**
   * A list of projects to showcase.
   */
  projects: [
    {
      title: "Plataforma de Gestión de Proyectos",
      description:
        "Una aplicación web para que los equipos colaboren y gestionen tareas. Cuenta con tableros Kanban, chat en tiempo real y seguimiento del progreso.",
      technologies: ["React", "Node.js", "WebSocket", "MongoDB"],
      link: "https://github.com/carlossanchez/project-manager",
      image: "https://picsum.photos/600/400?random=1",
      dataAiHint: "dashboard analytics",
    },
    {
      title: "Sitio de Cartera Personalizable",
      description:
        "Un generador de sitios de portafolio donde los usuarios pueden personalizar plantillas y mostrar su trabajo. Construido con Next.js para un rendimiento óptimo.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
      link: "https://github.com/carlossanchez/portfolio-builder",
      image: "https://picsum.photos/600/400?random=2",
      dataAiHint: "website portfolio",
    },
    {
      title: "API de Comercio Electrónico",
      description:
        "Una API RESTful robusta para una tienda en línea, con gestión de productos, autenticación de usuarios y procesamiento de pagos.",
      technologies: ["Node.js", "Express", "PostgreSQL", "Stripe"],
      link: "https://github.com/carlossanchez/ecommerce-api",
      image: "https://picsum.photos/600/400?random=3",
      dataAiHint: "code terminal",
    },
  ],
};
