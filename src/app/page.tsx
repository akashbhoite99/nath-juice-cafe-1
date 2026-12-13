/* =====================================================================
   HOME PAGE — section order is set here.
   HeroExperience = the scroll-controlled 3D strawberry milkshake story.
   ===================================================================== */

import HeroExperience from "@/components/hero/HeroExperience";
import BestSellers from "@/components/sections/BestSellers";
import FreshJuices from "@/components/sections/FreshJuices";
import Milkshakes from "@/components/sections/Milkshakes";
import CafeMenu from "@/components/sections/CafeMenu";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Reviews from "@/components/sections/Reviews";
import VisitCafe from "@/components/sections/VisitCafe";
import Contact from "@/components/sections/Contact";
import { site } from "@/config/site";

export default function Home() {
  return (
    <>
      <HeroExperience />
      <BestSellers />
      <FreshJuices />
      <Milkshakes />
      <CafeMenu />
      <WhyChooseUs />
      {/* hidden until real reviews are added (site.showReviews) */}
      {site.showReviews && <Reviews />}
      <VisitCafe />
      <Contact />
    </>
  );
}
