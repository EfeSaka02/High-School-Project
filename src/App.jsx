import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./layouts/Template/Navbar";
import Home from "./layouts/Template/Home";
import About from "./layouts/Template/About";
import News from "./layouts/Template/News";
import Gallery from "./layouts/Template/Gallery";
import Contact from "./layouts/Template/Contact";
import Footer from "./layouts/Template/Footer";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
