import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { SiTailwindcss, SiCplusplus } from "react-icons/si";
import { Brain, Boxes } from "lucide-react";

const Skills = ({ darkMode }) => {
  const skills = [
    {
      name: "HTML5",
      icon: <FaHtml5 size={50} className="text-orange-500" />,
    },
    {
      name: "CSS3",
      icon: <FaCss3Alt size={50} className="text-blue-500" />,
    },
    {
      name: "JavaScript",
      icon: <FaJs size={50} className="text-yellow-400" />,
    },
    {
      name: "React.js",
      icon: <FaReact size={50} className="text-cyan-400" />,
    },
    {
      name: "Tailwind CSS",
      icon: <SiTailwindcss size={50} className="text-sky-400" />,
    },
    {
      name: "Git",
      icon: <FaGitAlt size={50} className="text-orange-600" />,
    },
    {
      name: "GitHub",
      icon: (
        <FaGithub
          size={50}
          className={darkMode ? "text-white" : "text-black"}
        />
      ),
    },
    {
      name: "C++",
      icon: <SiCplusplus size={50} className="text-blue-500" />,
    },
    {
      name: "DSA",
      icon: <Brain size={50} className="text-pink-500" />,
    },
    {
      name: "OOP",
      icon: <Boxes size={50} className="text-green-500" />,
    },
  ];

  return (
    <section
      id="skills"
      className={`py-20 px-6 transition-all duration-300 ${
        darkMode
          ? "bg-slate-900 text-white"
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
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p
            className={`mt-4 text-lg ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Technologies and concepts I use to build modern, responsive web
            applications.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mt-14">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.08,
                y: -8,
              }}
              className={`rounded-2xl p-6 border transition-all duration-300 flex flex-col items-center justify-center ${
                darkMode
                  ? "bg-slate-800 border-slate-700 hover:border-cyan-400 shadow-xl hover:shadow-cyan-500/20"
                  : "bg-white border-gray-200 shadow-lg hover:shadow-2xl hover:border-cyan-400"
              }`}
            >
              {skill.icon}

              <h3 className="mt-5 text-lg font-semibold text-center">
                {skill.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;