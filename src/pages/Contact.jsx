import { useRef, useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Card } from "react-bootstrap";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  // UNCONTROLLED COMPONENTS — form fields managed by the DOM via refs, not React state
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const vehicleRef = useRef(null);
  const messageRef = useRef(null);

  // Event Handling — form submit reads current ref values
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const message = messageRef.current.value.trim();

    // Validation at the boundary (reading from uncontrolled inputs)
    if (!name || !email || !message) {
      setError("Please fill in all required fields.");
      return;
    }

    console.log("Contact form submitted:", {
      name,
      email,
      phone: phoneRef.current.value,
      interestedIn: vehicleRef.current.value,
      message,
    });

    setSubmitted(true);
  };

  // --- Conditional Rendering — success state after submit --- //
  if (submitted) {
    return (
      <Container className="py-5 text-center">
        <div className="display-1 mb-3">✅</div>
        <h3 className="fw-bold">Message Sent!</h3>
        <p className="text-muted mb-4">
          Thanks for reaching out. A team member will contact you within 24 hours.
        </p>
        <Button variant="outline-primary" onClick={() => setSubmitted(false)}>
          Send Another Message
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col lg={8}>
          <h2 className="fw-bold mb-1">Contact Us</h2>
          <p className="text-muted mb-4">
            Interested in a vehicle? Have a question? Fill out the form below and we'll be in touch.
          </p>

          {/* --- Conditional Rendering — validation error --- */}
          {error && (
            <Alert variant="danger" onClose={() => setError("")} dismissible>
              {error}
            </Alert>
          )}

          <Card className="border-0 shadow-sm p-4">
            {/* --- UNCONTROLLED COMPONENT — inputs are not wired to state. --- */}
            {/* --- We read values via refs only on submit. --- */}
            <Form onSubmit={handleSubmit} noValidate>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Full Name <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Jane Smith"
                      ref={nameRef}
                      defaultValue=""
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Email Address <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="jane@example.com"
                      ref={emailRef}
                      defaultValue=""
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                      type="tel"
                      placeholder="(555) 000-0000"
                      ref={phoneRef}
                      defaultValue=""
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Interested In</Form.Label>
                    {/* --- Uncontrolled select via ref ---*/}
                    <Form.Select ref={vehicleRef} defaultValue="">
                      <option value="">Select a vehicle type…</option>
                      <option value="Sports">Sports Cars</option>
                      <option value="Electric">Electric Vehicles</option>
                      <option value="Luxury">Luxury</option>
                      <option value="SUV / Truck">SUV / Trucks</option>
                      <option value="Other">Other / Not Sure</option>
                    </Form.Select>
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Form.Group>
                    <Form.Label>Message <span className="text-danger">*</span></Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      placeholder="Tell us what you're looking for…"
                      ref={messageRef}
                      defaultValue=""
                    />
                  </Form.Group>
                </Col>

                <Col xs={12}>
                  <Button type="submit" variant="primary" size="lg" className="w-100">
                    Send Message
                  </Button>
                </Col>
              </Row>
            </Form>
          </Card>

        </Col>
      </Row>
    </Container>
  );
}
