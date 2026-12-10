import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Stack from "./pages/Stack";
import Contact from "./pages/Contact";
import ValueProposal from "./pages/ValueProposal";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proyectos" element={<Projects />} />
        <Route path="/stack" element={<Stack />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/propuesta" element={<ValueProposal />} />
      </Routes>
      <Footer />
    </>
  );
}
