import React, { useState } from "react";

function ProductList() {

  const products = ["Laptop", "Phone", "Tablet"];
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) =>
    p.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>

      <h2>Product List</h2>

      <input
        type="text"
        placeholder="Search product"
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p>No products available</p>
      ) : (
        filtered.map((item, index) => (
          <p key={index}>{item}</p>
        ))
      )}

    </>
  );
}

export default ProductList;