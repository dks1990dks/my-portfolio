import { Link } from "react-router-dom";

function CTA() {
  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6">

        <div className="bg-sky-500 rounded-3xl p-16 text-center">

          <h2 className="text-5xl font-bold">
            Let's Build Something Great
          </h2>

          <p className="mt-6 text-lg">
            Available for freelance projects
            and collaborations.
          </p>

          <Link
            to="/contact"
            className="inline-block mt-10 bg-white text-black px-8 py-4 rounded-xl"
          >
            Hire Me
          </Link>

        </div>
      </div>
    </section>
  );
}

export default CTA;