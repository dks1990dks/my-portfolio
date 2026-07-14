import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

function ContactInfo() {
  return (
    <div>

      <div className="glass p-8 rounded-3xl mb-6">
        <h3 className="text-2xl font-bold">
          Availability
        </h3>

        <p className="text-green-400 mt-4">
          ● Available for Freelance Work
        </p>
      </div>

      <div className="glass p-8 rounded-3xl space-y-6">

        <div className="flex gap-4">
          <FaEnvelope className="text-sky-400 text-xl" />
          <span>dksaw1990@gmail.com</span>
        </div>

        <div className="flex gap-4">
          <FaPhone className="text-sky-400 text-xl" />
          <span>+91 9737833333</span>
        </div>

        <div className="flex gap-4">
          <FaMapMarkerAlt className="text-sky-400 text-xl" />
          <span>Surat, Gujarat</span>
        </div>

      </div>

    </div>
  );
}

export default ContactInfo;