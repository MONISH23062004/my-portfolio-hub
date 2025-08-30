import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTypewriter, Cursor } from "react-simple-typewriter";

export default function Hero() {
  const taglines = [
    "Aspiring Software Developer",
    "Full-Stack Development",
    "Cloud & DevOps",
  ];

  const [text] = useTypewriter({
    words: taglines,
    loop: true,
    typeSpeed: 80,
    deleteSpeed: 50,
    delaySpeed: 1500,
  });

  return (
    <section
      id="home"
      className="grid min-h-[calc(var(--vh,1vh)*90)] place-items-center py-16"
    >
      <div className="text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold sm:text-6xl"
        >
          Hi, I’m <span className="grad-text">Monish</span>
        </motion.h1>

        {/* Animated Tagline with Typewriter */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-4 text-lg sm:text-xl h-7 font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent"
        >
          {text}
          <Cursor cursorStyle="|" />
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="rounded-2xl bg-brand-500 px-5 py-3 font-semibold text-white shadow hover:bg-brand-600 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="rounded-2xl border border-slate-700 px-5 py-3 font-semibold hover:bg-slate-800 transition"
          >
            Contact Me
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-6 flex items-center justify-center gap-6 text-2xl"
        >
          <a
            href="https://github.com/MONISH23062004"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-300 transition duration-300"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/monish-s-t/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:text-blue-400 transition duration-300"
          >
            <FaLinkedin />
          </a>
        </motion.div>

        {/* Contact Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-4 text-slate-400 text-sm sm:text-base"
        >
          <p>
            <span className="font-bold text-white">Email:</span>{" "}
            <a
              href="mailto:monishstt@gmail.com"
              className="text-indigo-400 hover:text-indigo-500 transition font-medium"
            >
              monishstt@gmail.com
            </a>
          </p>
          <p>
            <span className="font-bold text-white">Phone:</span>{" "}
            <a
              href="tel:+919384561616"
              className="text-green-400 hover:text-green-500 transition font-medium"
            >
              +91 93845 61616
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
