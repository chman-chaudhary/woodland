import HeroSection from "./HeroSection/page";
import TopCategories from "./TopCategories/page";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <HeroSection />
      <TopCategories />
    </div>
  );
}
