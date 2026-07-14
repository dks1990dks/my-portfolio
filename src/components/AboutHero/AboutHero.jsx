import { motion } from "framer-motion";

function AboutHero() {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-sky-400 mb-4"
        >
          About Me
        </motion.p>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          className="text-5xl md:text-6xl font-bold"
        >
          Building Digital Products
          That Solve Real Problems.
        </motion.h1>

        <p className="mt-8 text-slate-300 text-lg leading-8">
          I am a React developer focused on modern UI,
          dashboards, SaaS applications, and business software.
          I enjoy transforming ideas into scalable products.
        </p>

      </div>
    </section>
  );
}

export default AboutHero;