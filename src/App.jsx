import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

function CatalogPlaceholder() {
  return <h1 className="p-6 text-2xl font-bold">Catalog Page</h1>;
}

function CartPlaceholder() {
  return <h1 className="p-6 text-2xl font-bold">Cart Page</h1>;
}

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