import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import AdventureCategories from "@/components/landing/AdventureCategories";
import AdventureMapSection from "@/components/landing/AdventureMapSection";
import ExperiencesGrid from "@/components/landing/ExperiencesGrid";
import AdventureStats from "@/components/landing/AdventureStats";
import CommunityStories from "@/components/landing/CommunityStories";
import RecentAdventures from "@/components/landing/RecentAdventures";
import FinalCTASection from "@/components/landing/FinalCTASection";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <AdventureCategories />
        <AdventureMapSection />
        <ExperiencesGrid />
        <AdventureStats />
        <CommunityStories />
        <RecentAdventures />
        <FinalCTASection />
      </main>
    </>
  );
}
