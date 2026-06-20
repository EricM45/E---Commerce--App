import { useEffect, useState } from "react";
import { Container, Row, Col, Button, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { cars } from "../data/cars";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- Component Lifecycle — useEffect simulates an async data fetch on mount ---
  useEffect(() => {
    const timer = setTimeout(() => {
      setFeatured(cars.filter((c) => c.featured));
      setLoading(false);
    }, 800);

    // --- Cleanup — runs on unmount (equivalent to componentWillUnmount) ---
    return () => clearTimeout(timer);
  }, []); // --- empty deps → runs once after initial render --- (componentDidMount)

  return (
    <>
      {/* --- Hero Section --- */}
      <div
        className="text-white text-center py-5"
        style={{
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
          minHeight: 420,
          display: "flex",
          alignItems: "center",
        }}
      >
        <Container>
          <h1 className="display-3 fw-bold mb-3">Drive Your Dream</h1>
          <p className="lead mb-4 text-light opacity-75">
            Browse hundreds of new vehicles — sports cars, EVs, trucks, and luxury rides.
            <br />
            Find the perfect car at AutoMarket.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Button as={Link} to="/shop" variant="primary" size="lg">
              Browse Inventory
            </Button>
            <Button as={Link} to="/contact" variant="outline-light" size="lg">
              Contact Us
            </Button>
          </div>
        </Container>
      </div>

      {/* --- Featured Cars --- */}
      <Container className="py-5">
        <h2 className="fw-bold mb-1">Featured Vehicles</h2>
        <p className="text-muted mb-4">Hand-picked by our experts — available now.</p>

        {/* --- Conditional Rendering — spinner while loading --- */}
        {loading ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" />
            <p className="mt-3 text-muted">Loading featured cars…</p>
          </div>
        ) : (
          /* --- Rendering Lists — map featured cars to ProductCard components --- */
          <Row xs={1} sm={2} lg={4} className="g-4">
            {featured.map((car) => (
              <Col key={car.id}>
                <ProductCard car={car} showFeaturedBadge={true} />
              </Col>
            ))}
          </Row>
        )}

        <div className="text-center mt-5">
          <Button as={Link} to="/shop" variant="outline-primary" size="lg">
            View All Vehicles →
          </Button>
        </div>
      </Container>

      {/* --- Value Props --- */}
      <div className="bg-light py-5">
        <Container>
          <Row className="g-4 text-center">
            {[
              { icon: "🛡️", title: "Certified Quality", text: "Every vehicle passes a 150-point inspection before listing." },
              { icon: "💳", title: "Easy Financing", text: "Rates as low as 0.9% APR with approved credit." },
              { icon: "🔧", title: "Free Service Plan", text: "Complimentary 2-year maintenance on all new purchases." },
              { icon: "🚚", title: "Home Delivery", text: "We deliver anywhere in the continental US." },
            ].map((item) => (
              <Col key={item.title} md={3}>
                <div className="fs-1 mb-2">{item.icon}</div>
                <h5 className="fw-bold">{item.title}</h5>
                <p className="text-muted small">{item.text}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </>
  );
}
