import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Experience", path: "/experience" },
  { name: "Contact", path: "/contact" },
  { name: "Resume", path: "/resume",},
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-xl bg-slate-950/80 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <NavLink to="/" className="text-3xl font-bold text-sky-400">
            <motion.h1
              whileHover={{ scale: 1.1 }}
              className="text-3xl font-bold"
            >
              Deepak.dev
            </motion.h1>
          </NavLink>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? "text-sky-400 border-b-2 border-sky-400 pb-1"
                    : "text-slate-300"
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <NavLink
            to="/contact"
            className="hidden lg:block bg-sky-500 px-5 py-3 rounded-xl"
          >
            Hire Me
          </NavLink>

          {/* Mobile Button */}
          <button className="lg:hidden text-2xl" onClick={() => setOpen(true)}>
            <FaBars />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3 }}
              className="fixed right-0 top-0 h-screen w-72 bg-slate-900 z-50 p-8"
            >
              <div className="flex justify-end">
                <button className="text-3xl" onClick={() => setOpen(false)}>
                  <FaTimes />
                </button>
              </div>

              <div className="flex flex-col gap-8 mt-12">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    onClick={() => setOpen(false)}
                    className="text-xl"
                  >
                    {link.name}
                  </NavLink>
                ))}

                <NavLink
                  to="/contact"
                  className="bg-sky-500 text-center py-3 rounded-xl"
                >
                  Hire Me
                </NavLink>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
