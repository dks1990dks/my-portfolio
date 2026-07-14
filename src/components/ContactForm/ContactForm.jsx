import { useState } from "react";

function ContactForm() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSuccess(true);
  };

  return (
    <div className="glass p-10 rounded-3xl">

      <h2 className="text-3xl font-bold mb-8">
        Send Message
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 rounded-xl bg-slate-800"
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full p-4 rounded-xl bg-slate-800"
          required
        />

        <input
          type="text"
          placeholder="Subject"
          className="w-full p-4 rounded-xl bg-slate-800"
        />

        <textarea
          rows="5"
          placeholder="Your Message"
          className="w-full p-4 rounded-xl bg-slate-800"
          required
        />

        <button className="w-full bg-sky-500 py-4 rounded-xl">
          Send Message
        </button>

        {success && (
          <p className="text-green-400">
            Message sent successfully.
          </p>
        )}

      </form>

    </div>
  );
}

export default ContactForm;