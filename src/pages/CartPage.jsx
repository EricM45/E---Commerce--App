import { useState } from "react";
import { Container, Row, Col, Button, Card, Modal, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cartItems, totalItems, totalPrice, clearCart } = useCart();
  const [showModal, setShowModal] = useState(false);
  const [ordered, setOrdered] = useState(false);

  // --- Event Handling — confirm purchase modal flow ---
  const handleConfirmOrder = () => {
    clearCart();
    setShowModal(false);
    setOrdered(true);
  };

  // --- Conditional Rendering — post-order success screen ---
  if (ordered) {
    return (
      <Container className="py-5 text-center">
        <div className="display-1 mb-3">🎉</div>
        <h2 className="fw-bold">Order Confirmed!</h2>
        <p className="text-muted mb-4">
          Thank you for your purchase. A confirmation will be sent to your email.
        </p>
        <Button as={Link} to="/shop" variant="primary" size="lg">
          Continue Shopping
        </Button>
      </Container>
    );
  }

  // --- Conditional Rendering — empty cart --- //
  if (cartItems.length === 0) {
    return (
      <Container className="py-5 text-center">
        <div className="display-1 mb-3">🛒</div>
        <h3 className="fw-bold">Your cart is empty</h3>
        <p className="text-muted mb-4">Browse our inventory and add a vehicle to get started.</p>
        <Button as={Link} to="/shop" variant="primary" size="lg">
          Shop Vehicles
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-1">Your Cart</h2>
      <p className="text-muted mb-4">
        {totalItems} item{totalItems !== 1 ? "s" : ""} selected
      </p>

      <Row className="g-4">
        <Col lg={8}>
          <Card className="border-0 shadow-sm p-3">
            {/* --- Rendering Lists — CartItem for each item --- */}
            {cartItems.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}

            <div className="mt-3 d-flex justify-content-between">
              <Button variant="outline-danger" size="sm" onClick={clearCart}>
                Clear Cart
              </Button>
              <Button as={Link} to="/shop" variant="outline-secondary" size="sm">
                ← Continue Shopping
              </Button>
            </div>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="border-0 shadow-sm p-4">
            <h5 className="fw-bold mb-3">Order Summary</h5>

            {/* --- Rendering Lists — line items in summary --- */}
            {cartItems.map((item) => (
              <div key={item.id} className="d-flex justify-content-between small text-muted mb-1">
                <span>
                  {item.make} {item.model} × {item.quantity}
                </span>
                <span>${(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}

            <hr />
            <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
              <span>Total</span>
              <span className="text-primary">${totalPrice.toLocaleString()}</span>
            </div>

            <Button
              variant="success"
              size="lg"
              className="w-100"
              onClick={() => setShowModal(true)}
            >
              Proceed to Checkout
            </Button>
          </Card>
        </Col>
      </Row>

      {/* --- React Bootstrap Modal — confirm order --- */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Your Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Alert variant="info" className="mb-3">
            You are about to purchase {totalItems} vehicle{totalItems !== 1 ? "s" : ""} for{" "}
            <strong>${totalPrice.toLocaleString()}</strong>.
          </Alert>
          <p className="text-muted small mb-0">
            This is a demo storefront — no real payment will be processed.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleConfirmOrder}>
            Confirm &amp; Place Order
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
