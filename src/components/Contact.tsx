import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { CONTACT } from "../constants";
import { useReducedMotion } from "../hooks/useReducedMotion";

export const Contact = () => {
  const reducedMotion = useReducedMotion();
  const telHref = `tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`;

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white pb-10 pt-10 lg:pt-12"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-xl text-center tracking-tight">
          <motion.h2
            id="contact-heading"
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
            className="text-2xl font-light tracking-tight text-black"
          >
            Get In Touch
          </motion.h2>

          <motion.p
            initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reducedMotion ? 0 : 0.6 }}
            className="mt-4 text-xs font-light text-neutral-600 sm:text-sm"
          >
            {CONTACT.address}
          </motion.p>

          <motion.p
            initial={reducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reducedMotion ? 0 : 0.6 }}
            className="mt-2 text-xs font-light text-neutral-600 sm:text-sm"
          >
            <a
              href={telHref}
              className="transition-colors hover:text-black"
            >
              {CONTACT.phone}
            </a>
          </motion.p>

          <div className="mt-2.5">
            <motion.a
              whileHover={reducedMotion ? undefined : { scale: 1.05 }}
              whileTap={reducedMotion ? undefined : { scale: 0.95 }}
              href={`mailto:${CONTACT.email}`}
              className="inline-block border-b-2 border-purple-600 pb-0.5 text-xs font-medium text-purple-600 transition-colors hover:border-purple-700 hover:text-purple-700 sm:text-sm"
            >
              {CONTACT.email}
            </motion.a>
          </div>

          <div className="mt-6 flex items-center justify-center gap-5 text-neutral-600">
            <a
              href="https://github.com/lma-dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 text-xs font-light transition-colors hover:text-black"
            >
              <FaGithub size={15} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <span className="text-neutral-300" aria-hidden="true">
              ·
            </span>
            <a
              href="https://www.linkedin.com/in/lwin-moe-aung-564a58222/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 text-xs font-light transition-colors hover:text-black"
            >
              <FaLinkedin size={15} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-neutral-100 pt-5 text-center text-xs font-light text-neutral-400">
          © {new Date().getFullYear()} Lwin Moe Aung
        </div>
      </div>
    </footer>
  );
};
