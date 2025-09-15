import React from "react";

interface Product {
  name: string;
  brand: string;
  quantity: number;
  price: number;
  currency: 'COP' | 'USD';
  isActive: boolean;
  category?: string;
  imageUrl?: string;
  tag?: string;
  dimension?: number;
}

interface User {
  name: string;
  lastname: string;
  address: string;
  phone: number;
}

const product1: Product[] = [
  { name: "zapatos", brand: "nike", quantity: 5, price: 15000, currency: 'COP', isActive: true },
  { name: "camisetas", brand: "adidas", quantity: 10, price: 20000, currency: 'COP', isActive: true, category: "ropa", tag: "oferta", dimension: 100 },
  { name: "gorras1", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "gorras2", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "gorras3", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "gorras4", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "gorras5", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "gorras6", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "gorras7", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "gorras8", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "gorras9", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "chanclas", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "manillas", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "reloj", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
  { name: "sudaderas", brand: "gucci", quantity: 30, price: 2000, currency: 'USD', isActive: false, category: "ropa", tag: "oferta", dimension: 50 },
];

const users1: User[] = [
  { name: "david", lastname: "agudelo ocampo", address: "calle 21-AA", phone: 123455 },
  { name: "julieta", lastname: "jaramillo", address: "carrera 111-#34-dd", phone: 345578 },
  { name: "pablo", lastname: "jaramillo", address: "carrera 111-#34-dd", phone: 344579 },
  { name: "juan", lastname: "arango", address: "carrera 111-#34-dd", phone: 344579 },
  { name: "manuel", lastname: "gomez", address: "carrera 111-#34-dd", phone: 344579 },
];

export default function Home() {
  return (
    <div>
      <h1>Product List</h1>
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {product1.map((product, index) => (
          <li
            key={index}
            style={{
              marginBottom: "15px",
              padding: "10px",
              border: "1px solid #ccc",
              borderRadius: "8px",
            }}
          >
            <p>Name: {product.name}</p>
            <p>Brand: {product.brand}</p>
            <p>Quantity: {product.quantity}</p>
            <p>Price: {product.price}</p>
            <p>Currency: {product.currency}</p>
            <p>Status: {product.isActive ? "Activo" : "Inactivo"}</p>
            {product.category && <p>Category: {product.category}</p>}
            {product.tag && <p>Tag: {product.tag}</p>}
            {product.dimension && <p>Dimension: {product.dimension}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}
