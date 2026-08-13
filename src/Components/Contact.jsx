
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = ({ darkMode }) => {
  return (
    <section
      id="contact"
      className={`py-20 px-6 transition-all duration-300 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-gray-100 text-slate-900"
      }`}
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Contact <span className="text-cyan-500">Me</span>
          </h2>

          <p
            className={`mt-4 text-lg ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Feel free to reach out. I'm always open to discussing
            job opportunities, projects, and collaboration.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-10 mt-14">

          {/* Left Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className={`rounded-2xl p-8 border transition-all duration-300 ${
              darkMode
                ? "bg-slate-900 border-slate-700"
                : "bg-white border-gray-200 shadow-lg"
            }`}
          >
            <h3 className="text-2xl font-semibold mb-8">
              Get In Touch
            </h3>

            <div className="space-y-7">

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="bg-cyan-500 text-white p-3 rounded-full">
                  <Mail size={20} />
                </div>

                <div>
                  <p
                    className={`text-sm ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Email
                  </p>

                  <a
                    href="mailto:panhalkarpratiksha7@gmail.com"
                    className="hover:text-cyan-500 transition"
                  >
                    panhalkarpratiksha7@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="bg-cyan-500 text-white p-3 rounded-full">
                  <Phone size={20} />
                </div>

                <div>
                  <p
                    className={`text-sm ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Phone
                  </p>

                  <a
                    href="tel:+918080092925"
                    className="hover:text-cyan-500 transition"
                  >
                    +91 8080092925
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="bg-cyan-500 text-white p-3 rounded-full">
                  <MapPin size={20} />
                </div>

                <div>
                  <p
                    className={`text-sm ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Location
                  </p>

                  <p>Kolhapur, Maharashtra</p>
                </div>
              </div>

            </div>

            {/* Social Icons */}
            <div className="flex gap-5 mt-10">

              {/* GitHub */}
              <a
                href="https://github.com/panhalkarpratiksha7-jpg"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className={`p-4 rounded-full transition-all duration-300 ${
                  darkMode
                    ? "bg-slate-800 hover:bg-cyan-500"
                    : "bg-gray-50 border border-gray-200 shadow hover:bg-cyan-500 hover:text-white"
                }`}
              >
                <FaGithub size={22} />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/pratiksha-panhalkar-a45190332"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className={`p-4 rounded-full transition-all duration-300 ${
                  darkMode
                    ? "bg-slate-800 hover:bg-cyan-500"
                    : "bg-gray-50 border border-gray-200 shadow hover:bg-cyan-500 hover:text-white"
                }`}
              >
                <FaLinkedin size={22} />
              </a>

            </div>
          </motion.div>

          {/* Right Card - Contact Form */}
          <motion.form
            action="https://formspree.io/f/mgawaoee"
            method="POST"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className={`rounded-2xl p-8 border transition-all duration-300 ${
              darkMode
                ? "bg-slate-900 border-slate-700"
                : "bg-white border-gray-200 shadow-lg"
            }`}
          >

            {/* Name */}
            <input
              type="text"
              name="name"
              required
              placeholder="Your Name"
              className={`w-full mb-5 p-4 rounded-xl border outline-none transition ${
                darkMode
                  ? "bg-slate-800 border-slate-700 placeholder:text-slate-400 focus:border-cyan-400"
                  : "bg-gray-50 border-gray-200 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500"
              }`}
            />

            {/* Email */}
            <input
              type="email"
              name="email"
              required
              placeholder="Your Email"
              className={`w-full mb-5 p-4 rounded-xl border outline-none transition ${
                darkMode
                  ? "bg-slate-800 border-slate-700 placeholder:text-slate-400 focus:border-cyan-400"
                  : "bg-gray-50 border-gray-200 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500"
              }`}
            />

            {/* Message */}
            <textarea
              name="message"
              required
              rows="6"
              placeholder="Your Message"
              className={`w-full p-4 rounded-xl border outline-none transition ${
                darkMode
                  ? "bg-slate-800 border-slate-700 placeholder:text-slate-400 focus:border-cyan-400"
                  : "bg-gray-50 border-gray-200 text-slate-900 placeholder:text-slate-500 focus:border-cyan-500"
              }`}
            ></textarea>

            {/* Submit */}
            <button
              type="submit"
              className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 text-white py-4 rounded-xl font-semibold shadow-lg transition"
            >
              Send Message
            </button>

          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;

