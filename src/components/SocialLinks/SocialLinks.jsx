import {
  FaGithub,
  FaLinkedin,
  FaTwitter
} from "react-icons/fa";

function SocialLinks() {
  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-10">
          Connect With Me
        </h2>

        <div className="flex justify-center gap-8">

          <a href="#">
            <FaGithub className="text-5xl hover:text-sky-400" />
          </a>

          <a href="#">
            <FaLinkedin className="text-5xl hover:text-sky-400" />
          </a>

          <a href="#">
            <FaTwitter className="text-5xl hover:text-sky-400" />
          </a>

        </div>

      </div>
    </section>
  );
}

export default SocialLinks;