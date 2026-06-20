import { useState, useMemo } from "react";
import { Container, Row, Col, Alert } from "react-bootstrap";
import ProductCard from "../components/ProductCard";
import SearchFilter from "../components/SearchFilter";
import { cars } from "../data/cars";
import { useDebounce } from "../hooks/useDebounce";

export default function Shop() {
  // ---State — controlled filter values ---
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // ---Custom hook — debounce the search input (300ms)---
  const debouncedSearch = useDebounce(search, 300);

  // ---useMemo — only recomputes when filters change (performance optimization)---
  const filteredCars = useMemo(() => {
    let result = [...cars];

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      result = result.filter(
        (c) =>
          c.make.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          c.color.toLowerCase().includes(q)
      );
    }

    if (category !== "All") {
      result = result.filter((c) => c.category === category);
    }

    switch (sort) {
      case "price-asc":  return result.sort((a, b) => a.price - b.price);
      case "price-desc": return result.sort((a, b) => b.price - a.price);
      case "hp-desc":    return result.sort((a, b) => b.horsepower - a.horsepower);
      case "year-desc":  return result.sort((a, b) => b.year - a.year);
      default:           return result;
    }
  }, [debouncedSearch, category, sort]);

  return (
    <Container className="py-5">
      <h2 className="fw-bold mb-1">Shop All Vehicles</h2>
      <p className="text-muted mb-4">{filteredCars.length} vehicle{filteredCars.length !== 1 ? "s" : ""} found</p>

      {/* --- Controlled Component — SearchFilter reads state, emits events back up --- */}
      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
      />

      {/* --- Conditional Rendering — empty state --- */}
      {filteredCars.length === 0 ? (
        <Alert variant="info" className="text-center py-5">
          <p className="fs-5 mb-1">No vehicles matched your search.</p>
          <p className="text-muted mb-0">Try adjusting your filters or search term.</p>
        </Alert>
      ) : (
        /* --- Rendering Lists — map over filtered cars --- */
        <Row xs={1} sm={2} lg={3} xl={4} className="g-4">
          {filteredCars.map((car) => (
            <Col key={car.id}>
              <ProductCard car={car} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
