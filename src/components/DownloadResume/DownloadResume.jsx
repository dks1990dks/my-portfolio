import { FaDownload } from "react-icons/fa";

function DownloadResume() {
  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">

        <div className="bg-sky-500 rounded-3xl p-12 text-center">

          <h2 className="text-4xl font-bold">
            Download My Resume
          </h2>

          <p className="mt-4">
            Get a complete overview of my skills and experience.
          </p>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-3 mt-8 bg-white text-black px-8 py-4 rounded-xl"
          >
            <FaDownload />
            Download Resume
          </a>

        </div>

      </div>
    </section>
  );
}

export default DownloadResume;