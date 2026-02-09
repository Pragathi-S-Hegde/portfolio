import { Container, Row, Col } from "react-bootstrap";
import { FaLinkedinIn, FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="justify-content-center text-center">
          <Col xs={12}>
            <div className="footer-social">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <FaLinkedinIn />
              </a>

              <a href="https://github.com" target="_blank" rel="noreferrer">
                <FaGithub />
              </a>

              <a href="mailto:pragathihegde@email.com">
                <FaEnvelope />
              </a>

              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagram />
              </a>
            </div>
          </Col>

          <Col xs={12}>
            <p className="footer-text">
              © {new Date().getFullYear()} Pragathi S Hegde. All Rights Reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
