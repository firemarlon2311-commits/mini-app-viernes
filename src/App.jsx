import { Routes, Route } from "react-router-dom";
import Navbar from "./componentes/navbar";
import Login from "./componentes/Login";
import Registro from "./componentes/Registro";
import Usuario from "./componentes/Usuario";

function App() {
  return (
    <div className="container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Login></Login>} />
        <Route path="/registro" element={<Registro></Registro>} />
        <Route path="/usuario" element={<Usuario></Usuario>} />
      </Routes>
    </div>
  );
}

export default App;
