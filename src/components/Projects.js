import { Container, Row } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import "animate.css";
import TrackVisibility from "react-on-screen";

export const Projects = () => {
  const projects = [
    {
      title: "Task Management System",
      description:
        "A task management application that allows users to add, update, and delete tasks through a clean and responsive UI.",
      tech: "HTML, Angular, SCSS, TypeScript",
      link: "https://task-management-system-s2mc.vercel.app",
    },
    {
      title: "Chat Bot Application",
      description:
        "A responsive chatbot frontend with modular components and dynamic user interactions.",
      tech: "HTML, CSS, JavaScript, Next.js, Firebase",
      link: "https://next-js-assignment-ed3wmape5-bpriyanka229s-projects.vercel.app",
    },
    {
      title: "Automated Recognition for Enhanced Farm Fields",
      description:
        "Deep learning-based solution for crop and weed identification using YOLOv5.",
      tech: "YOLOv5, Deep Learning",
      link: "#",
    },
    {
      title: "Remote Sensing Image Scene Classification",
      description:
        "Multi-granularity satellite image classification using CNN architectures.",
      tech: "CNN, ResNet34, U-Net, Streamlit",
      link: "#",
    },
    {
      title: "Library Management System",
      description:
        "Web application to automate library operations such as book tracking and borrowing.",
      tech: "MERN Stack",
      link: "#",
    },
    {
      title: "Institutional Research Publication System",
      description:
        "Full-stack system to manage research submissions, approvals, and publication workflows.",
      tech: "Laravel, MySQL, HTML, CSS, JavaScript, Bootstrap",
      link: "#",
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <TrackVisibility>
          {({ isVisible }) => (
            <div
              className={isVisible ? "animate__animated animate__fadeIn" : ""}
            >
              <h2 className="section-title">Projects</h2>

              <p className="section-subtitle">
                A curated selection of real-world and academic projects
                demonstrating my frontend, full-stack, and deep learning
                expertise.
              </p>

              <Row className="project-grid">
                {projects.map((project, index) => (
                  <ProjectCard key={index} {...project} />
                ))}
              </Row>
            </div>
          )}
        </TrackVisibility>
      </Container>
    </section>
  );
};
