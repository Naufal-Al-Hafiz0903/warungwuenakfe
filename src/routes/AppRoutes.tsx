import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<div className="pt-24 text-center text-white">Menu Page (Coming Soon)</div>} />
      <Route path="/cart" element={<div className="pt-24 text-center text-white">Cart Page (Coming Soon)</div>} />
    </Routes>
  );
}
