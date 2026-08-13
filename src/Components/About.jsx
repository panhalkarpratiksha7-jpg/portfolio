import { motion } from "framer-motion";
import { GraduationCap, Target, Heart } from "lucide-react";

const About = ({ darkMode }) => {
  return (
    <section
      id="about"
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
          <h2 className="text-4xl font-bold">
            About <span className="text-cyan-500">Me</span>
          </h2>

          <p
            className={`mt-4 max-w-2xl mx-auto ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
           Learn more about my education, skills, interests, and journey as a Software Developer.
          </p>
        </motion.div>


        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8 mt-14">


          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className={`p-8 min-h-105 rounded-2xl border transition-all duration-300 ${
              darkMode
                ? "bg-slate-900 border-slate-700 hover:border-cyan-400"
                : "bg-white border-gray-200 shadow-lg hover:shadow-xl hover:border-cyan-400"
            }`}
          >
            <GraduationCap
              className="text-cyan-500 mb-5"
              size={42}
            />

            <h3 className="text-2xl font-semibold mb-4">
              Education
            </h3>

            <p
              className={`leading-7 ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Bachelor of Technology (B.Tech)
              <br />
              Computer Science & Engineering
              <br /><br />

              Kolhapur Institute of Technology (KIT), Kolhapur
              <br /><br />

              2023 - 2027
              <br />
              CGPA: 7.0
              <br /><br />

              Currently pursuing Third Year Engineering and
              focusing on Software Development, Web Technologies,
              and Data Structures.
            </p>

          </motion.div>



          {/* Career Goal */}
          <motion.div
            initial={{ opacity: 1, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className={`p-8 min-h-105 rounded-2xl border transition-all duration-300 ${
              darkMode
                ? "bg-slate-900 border-slate-700 hover:border-cyan-400"
                : "bg-white border-gray-200 shadow-lg hover:shadow-xl hover:border-cyan-400"
            }`}
          >
            <Target
              className="text-cyan-500 mb-5"
              size={42}
            />

            <h3 className="text-2xl font-semibold mb-4">
              Career Goal
            </h3>

            <p
              className={`leading-7 ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              My goal is to start my career as a Software Developer,
              continuously improve my development skills, contribute
              to innovative software projects, and build impactful
              digital experiences using modern technologies.
            </p>

          </motion.div>



          {/* Interests */}
          <motion.div
            initial={{ opacity: 1, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className={`p-8 min-h-105 rounded-2xl border transition-all duration-300 ${
              darkMode
                ? "bg-slate-900 border-slate-700 hover:border-cyan-400"
                : "bg-white border-gray-200 shadow-lg hover:shadow-xl hover:border-cyan-400"
            }`}
          >
            <Heart
              className="text-cyan-500 mb-5"
              size={42}
            />

            <h3 className="text-2xl font-semibold mb-4">
              Interests
            </h3>

            <ul
              className={`space-y-3 ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              <li>💻 Software Development</li>
              <li>⚛️ React.js & Web Technologies</li>
              <li>🧩 Data Structures & Algorithms</li>
              <li>🚀 Building Real-world Projects</li>
              <li>📚 Learning New Technologies</li>
            </ul>

          </motion.div>


        </div>
      </div>
    </section>
  );
};

export default About;