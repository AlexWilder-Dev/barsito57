import DoorEntrance from "@/components/DoorEntrance";
import Nav from "@/components/Nav";
import HeroSection from "@/components/HeroSection";
import StorySection from "@/components/StorySection";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import FindUsSection from "@/components/FindUsSection";
import SherryPour from "@/components/SherryPour";

export default function Home() {
  return (
    <>
      <DoorEntrance />
      <SherryPour />
      <Nav />
      <main style={{ position: "relative" }}>
        <HeroSection />
        <StorySection />
        <MenuSection />
        <GallerySection />
        <FindUsSection />
      </main>
    </>
  );
}
