import ContactHero from "../../components/ContactHero/ContactHero";
import ContactInfo from "../../components/ContactInfo/ContactInfo";
import ContactForm from "../../components/ContactForm/ContactForm";
import SocialLinks from "../../components/SocialLinks/SocialLinks";
import MapSection from "../../components/MapSection/MapSection";
import ContactCTA from "../../components/ContactCTA/ContactCTA";

function Contact() {
  return (
    <>
      <ContactHero />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>

      <SocialLinks />
      <MapSection />
      <ContactCTA />
    </>
  );
}

export default Contact;