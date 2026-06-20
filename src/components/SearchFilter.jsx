import { Form, Row, Col, InputGroup } from "react-bootstrap";
import { categories } from "../data/cars";

// --- CONTROLLED COMPONENT — all inputs backed by React state --- (props from parent)
export default function SearchFilter({ search, onSearchChange, category, onCategoryChange, sort, onSortChange }) {
  return (
    <Row className="g-3 mb-4">
      <Col md={6}>
        {/* --- Controlled: value comes from state, onChange updates state --- */}
        <InputGroup>
          <InputGroup.Text>🔍</InputGroup.Text>
          <Form.Control
            type="text"
            placeholder="Search by make, model, or color…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </InputGroup>
      </Col>

      <Col md={3}>
        <Form.Select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          aria-label="Filter by category"
        >
          {/* --- Rendering Lists — map categories to options --- */}
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </Form.Select>
      </Col>

      <Col md={3}>
        <Form.Select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort vehicles"
        >
          {/* --- Sort Options --- */}
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
          <option value="hp-desc">Horsepower: High → Low</option>
          <option value="year-desc">Newest First</option>
        </Form.Select>
      </Col>
    </Row>
  );
}
