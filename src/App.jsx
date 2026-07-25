import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Evidence from "./components/Evidence.jsx";
import Trust from "./components/Trust.jsx";
import FileForm from "./components/FileForm.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HowItWorks />
      <Evidence />
      <Trust />
      <FileForm />
      <Footer />
    </div>
  );
}
