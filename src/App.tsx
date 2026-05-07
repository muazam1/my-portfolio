// React Imports
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// Custom Imports
import NotFound from "./views/NotFound";
import Home from "./views/Home";
import AdminAuth from "./views/Admin/AdminAuth";
import Dashboard from "./views/Admin/Dashboard";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminAuth><Dashboard /></AdminAuth>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
