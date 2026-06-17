import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Produtos from "./pages/Produtos";
import Vencendo from "./pages/Vencendo";
import Vencidos from "./pages/Vencidos";
import ListaCompras from "./pages/ListaCompras";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/vencendo" element={<Vencendo />} />
        <Route path="/vencidos" element={<Vencidos />} />
        <Route path="/lista-compras" element={<ListaCompras />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;