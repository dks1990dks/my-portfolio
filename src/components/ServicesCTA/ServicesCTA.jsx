import { Link } from "react-router-dom";

function ServicesCTA() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">

        <div className="bg-sky-500 rounded-3xl p-12 text-center">

          <h2 className="text-4xl font-bold">
            Have a Project in Mind?
          </h2>

          <p className="mt-4">
            Let's build something amazing together.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-8 bg-white text-black px-8 py-4 rounded-xl"
          >
            Contact Me
          </Link>

        </div>

      </div>
    </section>
  );
}

export default ServicesCTA;