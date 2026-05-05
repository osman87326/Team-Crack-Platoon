import Navbar from "../../components/Navbar";
import About from "../../components/About";
import MissionVision from "../../components/MissionVision";
import Contact from "../../components/Contact";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <main className="relative bg-[#FAFAFA]">
      <div className="bg-black">
        <Navbar />
      </div>
      <div className="pt-24">
        <About />
        <MissionVision />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
