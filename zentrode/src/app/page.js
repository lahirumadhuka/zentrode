"use client";

import axios from "axios";
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => {
        setProducts(res.data?.products);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      {loading ? (
        <h1>Loading...</h1>
      ) : error ? (
        <h1>{error}</h1>
      ) : (
        products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "4px solid black",
              width: "50%",
              margin: "auto",
              padding: "10px",
              marginTop: "10px",
              borderRadius: "12px",
            }}
          >
            <h3>{p.title}</h3>
            <img src={p.thumbnail} />
            <p>{p.description}</p>
            <p>{p.category}</p>
            <p>{p.price}</p>
            <p>{p.discountPercentage}</p>
            <p>{p.rating}</p>
            <p>{p.stock}</p>
            <p>{JSON.stringify(p.tags)}</p>
            <p>{p.brand}</p>
            <p>{p.sku}</p>
            <p>{p.weight}</p>
            <p>{JSON.stringify(p.dimensions)}</p>
            <p>{p.warrantyInformation}</p>
            <p>{p.shippingInformation}</p>
            <p>{p.availabilityStatus}</p>
            <p>{JSON.stringify(p.reviews)}</p>
            <p>{p.returnPolicy}</p>
            <p>{JSON.stringify(p.meta)}</p>
            <img src={p.images} style={{ width: "100%" }} />
          </div>
        ))
      )}
    </div>
  );
}
