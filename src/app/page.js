import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MissionVision from "../components/MissionVision";
import Services from "../components/Services";
import RecentUpdates from "../components/RecentUpdates";
import JoinJourneyBanner from "../components/JoinJourneyBanner";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="relative bg-[#FAFAFA]">
      <Navbar />
      <Hero />
      <div className="bg-[#FAFAFA]">
        <Services />
      </div>
      <RecentUpdates />
      <JoinJourneyBanner />
      <Footer />
    </main>
  );
}
