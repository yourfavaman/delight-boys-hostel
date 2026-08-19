
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Facilities from "./components/Facilities";
import Gallery from "./components/Gallery";
import CommunitySection from "./components/CommunitySection";
import Pricing from "./components/Pricing";
import Reviews from "./components/review/Review";
import Team from "./components/Team";
import Location from "./components/Location";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Dev from "./components/Dev";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Facilities />
      <Gallery />
      <CommunitySection />
      <Pricing />
      <Reviews />
      <Team />
      <Dev />
      <Location />
      <Contact />
      <Footer />
    </>
  );
}

export default App;