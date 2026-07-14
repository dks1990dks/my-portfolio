import { motion } from "framer-motion";

function ServicesHero() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-sky-400"
        >
          Services
        </motion.p>

        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="text-6xl font-bold mt-4"
        >
          Building Modern Digital Products
        </motion.h1>

        <p className="text-slate-300 mt-6 max-w-3xl mx-auto">
          I develop modern web applications, dashboards,
          SaaS products, and business software.
        </p>

      </div>
    </section>
  );
}

export default ServicesHero;