import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">

        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sky-400 mb-4"
          >
            Full Stack Developer
          </motion.p>

          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-6xl lg:text-7xl font-bold leading-tight"
          >
            Building Modern
            <span className="text-sky-400">
              {" "}Web Experiences
            </span>
          </motion.h1>

          <p className="mt-6 text-slate-300 text-lg">
            React Developer specializing in dashboards,
            SaaS applications, and business software.
          </p>

          <div className="flex gap-4 mt-10">
            <Link
              to="/projects"
              className="px-8 py-4 bg-sky-500 rounded-xl"
            >
              View Work
            </Link>

            <Link
              to="/contact"
              className="px-8 py-4 border border-slate-700 rounded-xl"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="w-80 h-80 rounded-full bg-sky-500/20 blur-3xl" />
        </div>

      </div>
    </section>
  );
}

export default Hero;