import { FaGithub, FaLinkedin } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="w-full bg-white">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8 lg:px-12"
      >
        <a
          href="#top"
          aria-label="Lwin Moe Aung — Home"
          className="lma-logo transition-opacity duration-200 hover:opacity-75"
        >
          <span>L</span>MA
        </a>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/lma-dev"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-black transition-all duration-200 hover:-translate-y-0.5 hover:border-black hover:shadow-sm"
          >
            <FaGithub size={18} aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/lwin-moe-aung-564a58222/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-black transition-all duration-200 hover:-translate-y-0.5 hover:border-black hover:shadow-sm"
          >
            <FaLinkedin size={18} aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
