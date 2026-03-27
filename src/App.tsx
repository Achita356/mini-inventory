import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import useInventory from "./hooks/useInventory";

function App() {
  const inventory = useInventory();

  return (
    <BrowserRouter>
      <div className="p-4 space-x-4 bg-gray-100">
        <Link to="/">Dashboard</Link>
        <Link to="/products">Products</Link>
      </div>

      <Routes>
        <Route path="/" element={<Dashboard {...inventory} />} />
        <Route path="/products" element={<Products {...inventory} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;