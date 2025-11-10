import { Routes, Route } from "react-router-dom";
import Allmeterials from "./Allmeterials";
import MainMaterials from "./MainMaterials";
import MaterialManagement from "./MaterialManagement";
import "bootstrap/dist/css/bootstrap.min.css";
import Home from "./Home";
import Navbar from "./Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/materialsdetail" element={<MainMaterials />} />
        <Route path="/se183061/all-materials" element={<Allmeterials />} />
        <Route path="/se183061/main-materials" element={<MainMaterials />} />
        <Route path="/se183061/management" element={<MaterialManagement />} />
      </Routes>
    </>
  );
}

export default App;
