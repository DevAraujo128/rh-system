import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/sign-in";
import Register from "./pages/auth/sign-up";
import Dashboard from "./pages/dashboard";
import Ferias from "./pages/ferias";
import Pagamento from "./pages/pagamento";
import Ponto from "./pages/ponto";

import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ferias" element={<Ferias />} />
        <Route path="/pagamento" element={<Pagamento />} />
        <Route path="/ponto" element={<Ponto />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
