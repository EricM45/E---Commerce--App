import { Card, Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

// --- Props: car (object), showFeaturedBadge (bool)--- 
export default function ProductCard({ car, showFeaturedBadge = false }) {
  const { addToCart, cartItems } = useCart();
  const navigate = useNavigate();

  const inCart = cartItems.some((i) => i.id === car.id);

  return (
    <Card className="h-100 shadow-sm border-0">
      <div className="position-relative overflow-hidden" style={{ height: 200 }}>
        <Card.Img
          variant="top"
          src={car.image}
          alt={`${car.year} ${car.make} ${car.model}`}
          style={{ objectFit: "cover", height: "100%", width: "100%" }}
        />
        {/* --- Conditional Rendering — featured ribbon --- */}
        {showFeaturedBadge && car.featured && (
          <Badge bg="warning" text="dark" className="position-absolute top-0 start-0 m-2">
            Featured
          </Badge>
        )}
        {/* --- Conditional Rendering — stock status --- */}
        <Badge
          bg={car.inStock ? "success" : "secondary"}
          className="position-absolute top-0 end-0 m-2"
        >
          {car.inStock ? "In Stock" : "Sold Out"}
        </Badge>
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title className="mb-1">
          {car.year} {car.make} {car.model}
        </Card.Title>
        <Card.Subtitle className="text-muted mb-2">{car.category}</Card.Subtitle>
        <p className="text-muted small flex-grow-1 mb-2">
          {car.horsepower} hp · {car.transmission} · {car.color}
        </p>
        <p className="fw-bold fs-5 text-primary mb-3">
          ${car.price.toLocaleString()}
        </p>

        <div className="d-flex gap-2">
          <Button
            variant="outline-secondary"
            size="sm"
            className="flex-grow-1"
            onClick={() => navigate(`/car/${car.id}`)}
          >
            Details
          </Button>

          {/* --- Conditional Rendering — add vs already-in-cart --- */}
          {car.inStock ? (
            <Button
              variant={inCart ? "success" : "primary"}
              size="sm"
              className="flex-grow-1"
              onClick={() => addToCart(car)}
              disabled={inCart}
            >
              {inCart ? "In Cart ✓" : "Add to Cart"}
            </Button>
          ) : (
            <Button variant="secondary" size="sm" className="flex-grow-1" disabled>
              Unavailable
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}
