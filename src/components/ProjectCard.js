import { Col } from "react-bootstrap";

export const ProjectCard = ({ title, description, tech, link }) => {
  return (
    <Col md={6} lg={4}>
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        className="project-card"
      >
        <h4 className="project-title-text">{title}</h4>

        <div className="project-tags">
          {tech.split(",").map((item, index) => (
            <span key={index} className="project-tag">
              {item.trim()}
            </span>
          ))}
        </div>

        <p className="project-description">{description}</p>
      </a>
    </Col>
  );
};
