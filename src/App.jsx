import { BrowserRouter, Routes, Route } from "react-router-dom";
import BarraNave from "./components/BarraNave";
import Rodape from "./components/Rodape";
import Inicio from "./pages/Inicio";
import Hiperfocos from "./pages/Hiperfocos";
import Sobre from "./pages/Sobre";

function App() {
  return (
    <BrowserRouter>
      <BarraNave />
      <main>
        <Routes>
          <Route path="/" element={<Inicio/>} />
          <Route path="/hiperfocos" element={<Hiperfocos />} />
          <Route path="/sobre" element={<Sobre />} />
        </Routes>
      </main>
      <Rodape />
    </BrowserRouter>
  );
}

export default App;