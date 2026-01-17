import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";

export default function App() {
  return (
    <Routes>
      {/* Home / Blog list */}
      <Route path="/" element={<Home />} />

      {/* Blog list route */}
      <Route path="/blogs" element={<Home />} />

      {/* Blog details by ID */}
      <Route path="/blogs/:id" element={<Home />} />

      {/* Fallback for any unknown route */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
