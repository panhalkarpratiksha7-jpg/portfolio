import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";
import careerhubImg from "../assets/Career-Hub.png";
import currencyImg from "../assets/Currency-Converter.png";
import amazonImg from "../assets/Amazon-clone.png";
import hotelImg from "../assets/Hotel-StonyGreek.png";
import tictactoe from "../assets/Tic Tac Toe.png"
import rockpaperscissors from "../assets/Rock-Paper-Scissor.png"
import img from "../assets/image.png"

const projects = [
  {
    title: "CareerHub - Job Portal",
    description:
      "A responsive Job Portal built with React.js and Tailwind CSS featuring job search, filters, profile management, resume upload, and a modern user interface.",
      image: img,
    technologies: ["React.js", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/panhalkarpratiksha7-jpg/careerhub-job-portal",
    live: "https://careerhub-job-portal.vercel.app",
  },
  {
    title: "Currency Converter",
    description:
      "A responsive currency converter that allows users to convert different currencies using JavaScript and API integration.",
    image: currencyImg,
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/panhalkarpratiksha7-jpg/Currency-Converter",
    live: "#",
  },

  {
    title: "Stoney Creek Hotel Clone",
    description:
      "A responsive hotel website clone built using HTML and CSS with an attractive landing page and responsive layout.",
    image: hotelImg,
    technologies: ["HTML", "CSS"],
    github: "https://github.com/panhalkarpratiksha7-jpg/Stoney-Creek-Hotel-Clone",
    live: " https://stoney-creek-hotel-clone.vercel.app/",
  },
  {
  title: "Tic Tac Toe Game",
  description:
    "A responsive two-player Tic Tac Toe game with win detection, draw detection, score tracking, and restart functionality. Built using JavaScript with an interactive and user-friendly interface.",
  technologies: ["HTML", "CSS", "JavaScript"],
  github: "https://github.com/panhalkarpratiksha7-jpg/Tick-Toc-Toe",
  live: "#",
  image: tictactoe,
},

];

const Projects = ({ darkMode }) => {
  return (
    <section
      id="projects"
      className={`py-20 px-6 transition-all duration-300 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl font-bold">
            My <span className="text-cyan-400">Projects</span>
          </h2>

          <p
            className={`mt-4 ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
            Here are some of the projects I've developed to improve my software
            development skills.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-14">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`rounded-2xl overflow-hidden border shadow-xl transition-all ${
                darkMode
                  ? "bg-slate-900 border-slate-800 hover:border-cyan-400"
                  : "bg-gray-100 border-gray-300 hover:border-cyan-500"
              }`}
            >
              {/* Project Image */}
            <div className="overflow-hidden h-56">
                <img
                    src={project.image}
                     alt={project.title}
                    className="w-full h-full object-cover transition duration-500 hover:scale-105"
                  />
             </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-semibold">
                  {project.title}
                </h3>

                <p
                  className={`mt-4 leading-7 ${
                    darkMode ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-cyan-500/20 text-cyan-500 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-4 mt-6">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                      darkMode
                        ? "bg-slate-800 hover:bg-slate-700"
                        : "bg-white border border-gray-300 hover:bg-gray-200"
                    }`}
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg transition"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;