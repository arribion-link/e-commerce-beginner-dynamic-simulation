// src/pages/Home.jsx
import { Link } from "react-router-dom";
import products from "../data/Product.js";

export default function Home() {
  return (
    <>
      <h1>Our Products</h1>
      <div
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        }}>
        {products.map((p) => (
          <Link
            key={p.id}
            to={`/products/${p.id}`}
            style={{ textDecoration: "none", color: "inherit" }}>
            <div
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "1rem",
                textAlign: "center",
                cursor: "pointer",
                transition: "transform .2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "scale(1.03)")
              }
              onMouseLeave={(e) => (e.currentTarget.style.transform = "")}>
              <h3 style={{ margin: "0 0 .5rem" }}>{p.name}</h3>
              <p style={{ margin: 0, fontWeight: "bold" }}>${p.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
