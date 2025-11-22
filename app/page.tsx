"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };

    fetchProducts();
  }, []);

  const handlePay = async (product: any) => {
    try {
      const res = await fetch("/api/checkout/onetime", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: "testuser@example.com", // or dynamic Clerk user
          productId: product.id,
        }),
      });

      if (!res.ok) throw new Error("Payment request failed");

      const payment = await res.json();
      console.log("Payment response:", payment);

      if (payment.payment_link_url) {
        window.location.href = payment.payment_link_url;
      } else {
        alert("No payment link returned from server");
      }
    } catch (err) {
      console.error("Payment error:", err);
      alert("Something went wrong while creating payment");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>
      <ul>
        {products.length > 0 ? (
          products.map((product) => (
            <div key={product.id || product.business_id} style={{ marginBottom: "16px" }}>
              <h2>{product.name}</h2>
              <p>Price: ₹{product.price / 100}</p>
              <button onClick={() => handlePay(product)}>Pay</button>
            </div>
          ))
        ) : (
          <p>Loading products...</p>
        )}
      </ul>
    </div>
  );
}
