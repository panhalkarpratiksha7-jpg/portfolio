import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import { Link } from "react-scroll";

const Footer = ({ darkMode }) => {
  return (
    <footer
      className={`transition-all duration-300 border-t ${
        darkMode
          ? "bg-slate-950 border-slate-800 text-white"
          : "bg-white border-gray-200 text-slate-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Left */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold text-cyan-500">
              Pratiksha Panhalkar
            </h2>

            <p
              className={`mt-2 ${
                darkMode ? "text-slate-400" : "text-slate-600"
              }`}
            >
              Software Developer | Frontend Developer
            </p>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">

            {/* GitHub */}
            <a
              href="https://github.com/panhalkarpratiksha7-jpg"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full transition-all duration-300 ${
                darkMode
                  ? "bg-slate-800 hover:bg-cyan-500"
                  : "bg-gray-100 border border-gray-200 shadow hover:bg-cyan-500 hover:text-white"
              }`}
            >
              <FaGithub size={22} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/pratiksha-panhalkar-a45190332"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full transition-all duration-300 ${
                darkMode
                  ? "bg-slate-800 hover:bg-cyan-500"
                  : "bg-gray-100 border border-gray-200 shadow hover:bg-cyan-500 hover:text-white"
              }`}
            >
              <FaLinkedin size={22} />
            </a>

            {/* Back to Top */}
            <Link
              to="home"
              smooth={true}
              duration={500}
              offset={-70}
              className="cursor-pointer bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            >
              <FaArrowUp size={18} />
            </Link>

          </div>
        </div>

        {/* Divider */}
        <div
          className={`my-6 border-t ${
            darkMode ? "border-slate-800" : "border-gray-200"
          }`}
        ></div>

        {/* Bottom */}
        <div
          className={`text-center text-sm ${
            darkMode ? "text-slate-500" : "text-slate-600"
          }`}
        >
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-cyan-500">
            Pratiksha Panhalkar
          </span>
          . All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;