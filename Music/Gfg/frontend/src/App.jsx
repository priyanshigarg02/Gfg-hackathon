import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./components/screens/homepage";
import Login from "./components/screens/login";
import Dashboard from "./components/screens/dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;