import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Badge, ListGroup, Spinner, Alert } from "react-bootstrap";
import { cars } from "../data/cars";
import { useCart } from "../context/CartContext";

export default function CarDetail() {
  const { id } = useParams();            // React Router — read URL param
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // ---Component Lifecycle — fetch car data on mount / when id changes ---(componentDidMount + componentDidUpdate)
  useEffect(() => {
    setLoading(true);
    setNotFound(false);

    const timer = setTimeout(() => {
      const found = cars.find((c) => c.id === Number(id));
      if (found) {
        setCar(found);
      } else {
        setNotFound(true);
      }
      setLoading(false);
    }, 500);

    // --- Cleanup — cancel pending lookup if id changes before it resolves --- //
    return () => clearTimeout(timer);
  }, [id]);

  // --- Conditional Rendering — loading state --- //
  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3 text-muted">Loading vehicle details…</p>
      </Container>
    );
  }

  // --- Conditional Rendering — 404 state --- //
  if (notFound) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          <Alert.Heading>Vehicle not found</Alert.Heading>
          <p>We couldn't find a vehicle with that ID.</p>
          <Button variant="outline-danger" onClick={() => navigate("/shop")}>
            Back to Shop
          </Button>
        </Alert>
      </Container>
    );
  }

  const inCart = cartItems.some((i) => i.id === car.id);

  const specs = [
    ["Year", car.year],
    ["Make", car.make],
    ["Model", car.model],
    ["Category", car.category],
    ["Horsepower", `${car.horsepower} hp`],
    ["Transmission", car.transmission],
    ["Color", car.color],
    ["Mileage", car.mileage === 0 ? "New" : `${car.mileage.toLocaleString()} mi`],
    ["Availability", car.inStock ? "In Stock" : "Sold Out"],
  ];

  return (
    <Container className="py-5">
      <Button variant="outline-secondary" className="mb-4" onClick={() => navigate(-1)}>
        ← Back
      </Button>

      <Row className="g-5">
        <Col md={6}>
          <img
            src={car.image}
            alt={`${car.year} ${car.make} ${car.model}`}
            className="img-fluid rounded shadow"
            style={{ width: "100%", maxHeight: 380, objectFit: "cover" }}
          />
        </Col>

        <Col md={6}>
          <div className="d-flex align-items-center gap-2 mb-2">
            <Badge bg="secondary">{car.category}</Badge>
            {/* --- Conditional Rendering — stock badge --- */}
            <Badge bg={car.inStock ? "success" : "danger"}>
              {car.inStock ? "In Stock" : "Sold Out"}
            </Badge>
          </div>

          <h2 className="fw-bold">
            {car.year} {car.make} {car.model}
          </h2>
          <p className="fs-3 text-primary fw-bold">${car.price.toLocaleString()}</p>
          <p className="text-muted">{car.description}</p>

          <ListGroup variant="flush" className="mb-4">
            {/* --- Rendering Lists — spec rows --- */}
            {specs.map(([label, value]) => (
              <ListGroup.Item key={label} className="px-0 d-flex justify-content-between">
                <span className="text-muted">{label}</span>
                <span className="fw-semibold">{value}</span>
              </ListGroup.Item>
            ))}
          </ListGroup>

          {/* --- Conditional Rendering — CTA based on stock + cart state --- */}
          {car.inStock ? (
            <Button
              variant={inCart ? "success" : "primary"}
              size="lg"
              className="w-100"
              onClick={() => addToCart(car)}
              disabled={inCart}
            >
              {inCart ? "✓ Added to Cart" : "Add to Cart"}
            </Button>
          ) : (
            <Button variant="secondary" size="lg" className="w-100" disabled>
              Currently Unavailable
            </Button>
          )}
        </Col>
      </Row>
    </Container>
  );
}
