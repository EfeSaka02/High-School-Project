import Navbar from "./Navbar";
import DescriptionSection from "./DescriptionSection";
import NewsSection from "./NewsSection";
import Gallery from "./Gallery";
import Footer from "./Footer";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import News from "./News";

const Template1 = () => {
  return (
    <div className="font-sans">
      <Navbar />
      <DescriptionSection />
      <NewsSection />
      <Gallery />
      <Footer />
      <About />
      <Contact />
      <Home />
      <News />
    </div>
  );
};

export default Template1;
