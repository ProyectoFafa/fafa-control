import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardPage from "./pages/DashboardPage";
import Divisas from "./pages/Divisas";
import Operaciones from "./pages/Operaciones";
import Clientes from "./pages/Clientes";
import Reportes from "./pages/Reportes";
import Carteles from "./pages/Carteles";
import Configuracion from "./pages/Configuracion";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/divisas" element={<Divisas />} />
        <Route path="/operaciones" element={<Operaciones />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/reportes" element={<Reportes />} />
        <Route path="/carteles" element={<Carteles />} />
        <Route path="/configuracion" element={<Configuracion />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;