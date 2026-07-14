import { motion } from "framer-motion";

function ContactHero() {
  return (
    <section className="py-28 text-center">
      <div className="max-w-5xl mx-auto px-6">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sky-400 uppercase tracking-widest"
        >
          Contact
        </motion.p>

        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-7xl font-bold mt-4"
        >
          Let's Work Together
        </motion.h1>

        <p className="text-slate-300 mt-8 text-lg">
          Available for freelance projects, web applications,
          dashboards, and SaaS products.
        </p>

      </div>
    </section>
  );
}

export default ContactHero;