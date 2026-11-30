import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProveedorTienda } from './contexto/ContextoTienda';
import Encabezado from './componentes/Encabezado';
import Inicio from './paginas/Inicio';
import Inventario from './paginas/Inventario';
import Ventas from './paginas/Ventas';
import Reportes from './paginas/Reportes';

function App() {
  return (
    <ProveedorTienda>
      <Router>
        <Encabezado />
        <main>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/inventario" element={<Inventario />} />
            <Route path="/ventas" element={<Ventas />} />
            <Route path="/reportes" element={<Reportes />} />
          </Routes>
        </main>
      </Router>
    </ProveedorTienda>
  );
}

export default App;
