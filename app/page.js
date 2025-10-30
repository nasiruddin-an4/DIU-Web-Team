import Image from "next/image";
import HeroSection from "./Components/HeroSection";
import ProjectStatusCards from "./Components/ProjectStatusCards";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <ProjectStatusCards />
    </div>
  );
}
