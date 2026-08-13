import { motion } from "framer-motion";
import { Download } from "lucide-react";

const Resume = ({ darkMode }) => {
  return (
    <section
      id="resume"
      className={`py-20 px-6 transition-all duration-300 ${
        darkMode
          ? "bg-slate-900 text-white"
          : "bg-gray-100 text-slate-900"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className={`rounded-3xl p-10 md:p-14 text-center border transition-all duration-300 ${
            darkMode
              ? "bg-slate-800 border-slate-700 hover:border-cyan-400 shadow-2xl"
              : "bg-white border-gray-200 shadow-xl hover:shadow-2xl hover:border-cyan-400"
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-cyan-400">Resume</span>
          </h2>

          <p
            className={`mt-6 text-lg leading-8 max-w-2xl mx-auto ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Download my resume to explore my education, technical skills,
            projects, certifications, and achievements. I'm always excited to
            work on challenging software development projects.
          </p>

          <a
            href="/CSE_A22_Resume.pdf"
            download
            className="inline-flex items-center gap-3 mt-10 bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-xl font-semibold transition duration-300 shadow-lg hover:shadow-cyan-500/40 hover:-translate-y-1"
          >
            <Download size={22} />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;