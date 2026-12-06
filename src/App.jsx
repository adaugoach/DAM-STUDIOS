import "./App.css";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Features from "./components/Features";
import Hero from "./components/Hero";
import Testimonials from "./components/Testimonials";
import Bookings from "./components/Bookings";
import Footer from "./components/Footer";
function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Bookings />
      <Features />
      <Portfolio />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;
