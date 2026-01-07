import Hero from "./components/Hero";
import FeaturedEpisodes from "./components/FeaturedEpisodes";
import PlatformStrip from "./components/PlatformStrip";
import ExploreCategories from "./components/ExploreCategories";
import HostsSpotlight from "./components/HostsSpotlight";
import LatestEpisodesCarousel from "./components/LatestEpisodesCarousel";
import JoinWaitlist from "./components/JoinWaitlist";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Hero />
      <PlatformStrip />
      <FeaturedEpisodes />
      <LatestEpisodesCarousel />
      <ExploreCategories />
      <HostsSpotlight />
      <JoinWaitlist />
      <Footer />
    </main>
  );
}
