import { FaDownload } from "react-icons/fa";

function ResumeCTA() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">

        <div className="bg-sky-500 rounded-3xl p-12 text-center">

          <h2 className="text-4xl font-bold">
            Download My Resume
          </h2>

          <p className="mt-4">
            View my projects, skills, and experience.
          </p>

          <button className="mt-8 bg-white text-black px-8 py-4 rounded-xl flex items-center gap-3 mx-auto">
            <FaDownload />
            Download Resume
          </button>

        </div>

      </div>
    </section>
  );
}

export default ResumeCTA;