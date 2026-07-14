import ServicesHero from "../../components/ServicesHero/ServicesHero";
import ServiceCards from "../../components/ServiceCards/ServiceCards";
import ProcessTimeline from "../../components/ProcessTimeline/ProcessTimeline";
import Pricing from "../../components/Pricing/Pricing";
import WhyHireMe from "../../components/WhyHireMe/WhyHireMe";
import ServicesCTA from "../../components/ServicesCTA/ServicesCTA";

function Services() {
  return (
    <>
      <ServicesHero />
      <ServiceCards />
      <ProcessTimeline />
      <Pricing />
      <WhyHireMe />
      <ServicesCTA />
    </>
  );
}

export default Services;