import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./Home";
import Services from "./Services";
import Skills from "./Skills";
import Education from "./Education";
import Experience from "./Experience";
import Projects from "./Projects";
import About from "./About";
import Contact from "./Contact";
import MyNavbar from "./MyNavbar";
import Footer from "./Footer";
import Testimonials  from "./Testimonials "
function App() {
  return (
    <>
      <MyNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />

        <Route path="/services" element={<Services />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/education" element={<Education />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/Testimonials" element={<Testimonials />} />

        <Route path="/contact" element={<Contact />} />
      </Routes>
      
    <Footer/>

    </>
  );
}

export default App;





