import { useState, useEffect } from "react";
import axios from "axios";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
function CatalogPlaceholder() {
  const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);
function CatalogPlaceholder() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products?limit=8")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return <h1 className="p-6 text-2xl font-bold">Catalog Page</h1>;
}
  return <h1 className="p-6 text-2xl font-bold">Catalog Page</h1>;
}

function CartPlaceholder() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products?limit=8")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="p-6 text-gray-600">Loading products...</p>;
  }

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {products.map((product) => (
        <div key={product.id} className="border rounded-lg p-4 flex flex-col">
          <img
            src={product.image}
            alt={product.title}
            className="h-40 object-contain mb-4"
          />
          <h2 className="text-sm font-semibold line-clamp-2 mb-2">
            {product.title}
          </h2>
          <p className="text-base font-bold mt-auto mb-3">${product.price}</p>
          <button
            type="button"
            className="bg-blue-600 text-white text-sm py-2 rounded hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <header className="flex items-center justify-between border-b px-6 py-4">
        <Link to="/" className="text-lg font-bold">
          Week 2 Catalog
        </Link>
        <nav className="flex gap-4 text-sm font-medium">
          <Link to="/" className="hover:text-blue-600">
            Catalog
          </Link>
          <Link to="/cart" className="hover:text-blue-600">
            Cart (0)
          </Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<CatalogPlaceholder />} />
        <Route path="/cart" element={<CartPlaceholder />} />
      </Routes>
    </BrowserRouter>
  );
}