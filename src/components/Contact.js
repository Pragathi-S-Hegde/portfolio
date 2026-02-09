import { useState, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import emailjs from "emailjs-com";
import contactImg from "../assets/img/contact-img.svg";

export const Contact = () => {
  const textareaRef = useRef(null);

  const formInitialDetails = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  };

  const [formDetails, setFormDetails] = useState(formInitialDetails);
  const [buttonText, setButtonText] = useState("Send");
  const [status, setStatus] = useState("");

  const onFormUpdate = (field, value) => {
    setFormDetails({ ...formDetails, [field]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setButtonText("Sending...");

    emailjs
      .send(
        "service_6cr52tu",
        "template_7ielrt9",
        formDetails,
        "KvU8PR-bWjnTKomkQ"
      )
      .then(
        () => {
          setStatus("✅Message sent successfully!");
          setButtonText("Send");
          setFormDetails(formInitialDetails);

          // Reset textarea height
          if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
          }

          //  Auto hide message
          setTimeout(() => setStatus(""), 3000);
        },
        () => {
          setStatus("❌ Failed to send message. Try again.");
          setButtonText("Send");

          setTimeout(() => setStatus(""), 3000);
        }
      );
  };

  return (
    <section className="contact" id="contact">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <img src={contactImg} alt="Contact" />
          </Col>

          <Col md={6}>
            <h2>Get In Touch</h2>

            <form onSubmit={handleSubmit}>
              <Row>
                <Col sm={6}>
                  <input
                    placeholder="First Name"
                    value={formDetails.firstName}
                    onChange={(e) =>
                      onFormUpdate("firstName", e.target.value)
                    }
                    required
                  />
                </Col>

                <Col sm={6}>
                  <input
                    placeholder="Last Name"
                    value={formDetails.lastName}
                    onChange={(e) =>
                      onFormUpdate("lastName", e.target.value)
                    }
                    required
                  />
                </Col>

                <Col sm={6}>
                  <input
                    type="email"
                    placeholder="Email"
                    value={formDetails.email}
                    onChange={(e) =>
                      onFormUpdate("email", e.target.value)
                    }
                    required
                  />
                </Col>

                <Col sm={6}>
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={formDetails.phone}
                    onChange={(e) =>
                      onFormUpdate("phone", e.target.value)
                    }
                  />
                </Col>

                <Col>
                  <textarea
                    ref={textareaRef}
                    rows="6"
                    placeholder="Message"
                    value={formDetails.message}
                    onChange={(e) =>
                      onFormUpdate("message", e.target.value)
                    }
                    required
                  />

                  {/* ✅ STATUS ONLY HERE */}
                  {status && (
                    <p
                      style={{
                        marginTop: "10px",
                        color: status.includes("✅")
                          ? "#00ff99"
                          : "#ff4d4d",
                        fontWeight: "500",
                      }}
                    >
                      {status}
                    </p>
                  )}

                  <button type="submit">
                    <span>{buttonText}</span>
                  </button>
                </Col>
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
