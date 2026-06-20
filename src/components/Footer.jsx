import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-light mt-5 py-4">
      <Container>
        <Row className="g-3">
          <Col md={4}>
            <h6 className="fw-bold">🚗 AutoMarket</h6>
            <p className="text-muted small mb-0">
              Your premier destination for new and pre-owned vehicles. Quality you can trust.
            </p>
          </Col>
          <Col md={4}>
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled small">
              <li><Link to="/" className="text-muted text-decoration-none">Home</Link></li>
              <li><Link to="/shop" className="text-muted text-decoration-none">Shop</Link></li>
              <li><Link to="/contact" className="text-muted text-decoration-none">Contact</Link></li>
            </ul>
          </Col>
          <Col md={4}>
            <h6 className="fw-bold">Contact</h6>
            <p className="text-muted small mb-0">
              123 Auto Drive, Detroit, MI 48201<br />
              (800) 555-AUTO<br />
              info@automarket.com
            </p>
          </Col>
        </Row>
        <hr className="border-secondary" />
        <p className="text-center text-muted small mb-0">
          © {new Date().getFullYear()} AutoMarket. Built with React + React Bootstrap.
        </p>
      </Container>
    </footer>
  );
}
