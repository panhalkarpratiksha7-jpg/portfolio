import { motion } from "framer-motion";
import { ArrowDownToLine, FolderOpen } from "lucide-react";
import { Link } from "react-scroll";
import profile from "../assets/Profile.jpg";

const Hero = ({ darkMode }) => {
  return (
    <section
      id="home"
      className={`min-h-[90vh] flex items-center justify-center px-6 py-24 transition-all duration-500 ${
        darkMode
          ? "bg-linear-to-br from-slate-950 via-slate-900 to-slate-950 text-white"
          : "bg-linear-to-br from-gray-100 via-white to-cyan-50 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="text-cyan-500 text-lg font-medium mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            Pratiksha
            <br />
            <span className="text-cyan-500">Panhalkar</span>
          </h1>

          <h2
            className={`text-2xl md:text-3xl font-semibold mt-5 ${
              darkMode ? "text-slate-300" : "text-slate-700"
            }`}
          >
            Software Developer
          </h2>

          <p
            className={`mt-6 max-w-xl leading-8 text-lg ${
              darkMode ? "text-slate-400" : "text-slate-600"
            }`}
          >
           Passionate Software Developer skilled in programming,
            web technologies, JavaScript, React.js, and Data Structures.
            I enjoy building efficient, scalable, and user-friendly
            software applications while continuously learning new
            technologies.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-70}
              className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 hover:scale-105 text-white px-7 py-3 rounded-full font-semibold transition-all duration-300 cursor-pointer shadow-lg"
            >
              <FolderOpen size={20} />
              View Projects
            </Link>

            <a
              href="/CSE_A22_Resume.pdf"
              download
              className={`flex items-center gap-2 px-7 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 border ${
                darkMode
                  ? "border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900"
                  : "border-cyan-500 text-cyan-600 hover:bg-cyan-500 hover:text-white"
              }`}
            >
              <ArrowDownToLine size={20} />
              Download Resume
            </a>
          </div>

          {/* Statistics */}
          <div className="flex gap-10 mt-12 flex-wrap">
            <div>
              <h3 className="text-3xl font-bold text-cyan-500">4+</h3>
              <p className={darkMode ? "text-slate-400" : "text-slate-600"}>
                Projects
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-500">5+</h3>
              <p className={darkMode ? "text-slate-400" : "text-slate-600"}>
                Skills
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-cyan-500">2027</h3>
              <p className={darkMode ? "text-slate-400" : "text-slate-600"}>
                Graduation
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{
            opacity: 1,
            x: 0,
            y: [0, -12, 0],
          }}
          transition={{
            opacity: { duration: 0.8 },
            x: { duration: 0.8 },
            y: {
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="flex justify-center"
        >
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-cyan-400/30 blur-[80px] rounded-full"></div>

            {/* Profile Image */}
            <img
              src={profile}
              alt="Pratiksha Panhalkar"
              className="relative w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-cyan-400 shadow-[0_0_50px_rgba(6,182,212,0.35)] transition-transform duration-500 hover:scale-105"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;