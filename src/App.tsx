import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedFood from "./components/FeaturedFood";
import WhyLocalsLove from "./components/WhyLocalsLove";
import About from "./components/About";
import Reviews from "./components/Reviews";
import HoursLocation from "./components/HoursLocation";
import VisitInfo from "./components/VisitInfo";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedFood />
        <WhyLocalsLove />
        <About />
        <Reviews />
        <HoursLocation />
        <VisitInfo />
      </main>
      <Footer />
    </>
  );
}
