import { useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaEye } from "react-icons/fa";

export const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Navbar expand="md" fixed="top" className={scrolled ? "scrolled" : ""}>
      <Container>
        <Navbar.Brand href="#home" className="brand-name">
          Pragathi S Hegde
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link href="#home" className="navbar-link">Home</Nav.Link>
            <Nav.Link href="#skills" className="navbar-link">Skills</Nav.Link>
            <Nav.Link href="#projects" className="navbar-link">Projects</Nav.Link>
          </Nav>

          <span className="navbar-text">
            {/* Resume */}
            <a
              href="/PragathiSHegde_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="nav-btn"
            >
              <FaEye /> View Resume
            </a>

            {/* GUARANTEED SCROLL */}
            <a href="#contact" className="nav-btn">
              Let’s Connect
            </a>
          </span>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};
