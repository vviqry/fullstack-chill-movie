
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import Home from "./pages/Home/Home.jsx";
import DaftarSaya from "./pages/DaftarSaya/DaftarSaya.jsx";
import ProfilSaya from "./pages/ProfilSaya/ProfilSaya.jsx";
import Playground from "./pages/Playground.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/daftar-saya" element={<DaftarSaya />} />
      <Route path="/profil" element={<ProfilSaya />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/test" element={<Playground />} />
    </Routes>
  );
}

export default App;
