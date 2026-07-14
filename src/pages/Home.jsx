import Hero from "../components/Hero/Hero";
import Stats from "../components/Stats/Stats";
import FeaturedProject from "../components/FeaturedProject/FeaturedProject";
import ServicesPreview from "../components/ServicesPreview/ServicesPreview";
import LatestProjects from "../components/LatestProjects/LatestProjects";
import CTA from "../components/CTA/CTA";


function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedProject />
      <ServicesPreview />
      <LatestProjects />
      <CTA />
    </>
  );
}

export default Home;