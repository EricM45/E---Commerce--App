import { Row, Col, Image, Button, ButtonGroup } from "react-bootstrap";
import { useCart } from "../context/CartContext";

// -- Props: item ({ id, make, model, year, price, image, quantity -- })
export default function CartItem({ item }) {
  const { increment, decrement, removeFromCart } = useCart();

  return (
    <Row className="align-items-center py-3 border-bottom g-3">
      <Col xs={3} md={2}>
        <Image
          src={item.image}
          alt={item.model}
          rounded
          fluid
          style={{ maxHeight: 70, objectFit: "cover", width: "100%" }}
        />
      </Col>

      <Col xs={9} md={4}>
        <p className="fw-semibold mb-0">
          {item.year} {item.make} {item.model}
        </p>
        <p className="text-muted small mb-0">${item.price.toLocaleString()} ea.</p>
      </Col>

      {/* -- Event Handling — increment / decrement buttons -- */}
      <Col xs={6} md={3} className="d-flex align-items-center">
        <ButtonGroup size="sm">
          <Button variant="outline-secondary" onClick={() => decrement(item.id)}>
            −
          </Button>
          <Button variant="light" disabled className="px-3">
            {item.quantity}
          </Button>
          <Button variant="outline-secondary" onClick={() => increment(item.id)}>
            +
          </Button>
        </ButtonGroup>
      </Col>

      <Col xs={4} md={2} className="text-end fw-bold">
        ${(item.price * item.quantity).toLocaleString()}
      </Col>

      <Col xs={2} md={1} className="text-end">
        {/* -- Event Handling — remove item -- */}
        <Button
          variant="outline-danger"
          size="sm"
          onClick={() => removeFromCart(item.id)}
          aria-label="Remove item"
        >
          ✕
        </Button>
      </Col>
    </Row>
  );
}
