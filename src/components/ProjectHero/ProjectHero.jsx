import { motion } from "framer-motion";

function ProjectHero() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background Blur */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl"></div>
      <div className="absolute right-20 bottom-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sky-400 mb-4 uppercase tracking-widest"
        >
          My Work
        </motion.p>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-bold"
        >
          Featured
          <span className="text-sky-400"> Projects</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto mt-8 text-slate-300 text-lg"
        >
          A collection of SaaS applications, dashboards,
          business software, trading platforms, and modern
          web applications built with React and modern
          technologies.
        </motion.p>

      </div>
    </section>
  );
}

export default ProjectHero;