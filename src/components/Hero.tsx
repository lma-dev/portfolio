import { motion } from "framer-motion";
import { BsChatDotsFill } from "react-icons/bs";
import { HERO_CONTENT } from "../constants/index";
import profilePicWebp from "../assets/profileOne.jpg?w=1200&format=webp&quality=90&imagetools";
import profilePicFallback from "../assets/profileOne.jpg?w=1200&quality=90&imagetools";
import { useReducedMotion } from "../hooks/useReducedMotion";

const container = (delay: number, reducedMotion: boolean) =>
  reducedMotion
    ? {
        hidden: { x: 0, opacity: 1 },
        visible: { x: 0, opacity: 1 },
      }
    : {
        hidden: { x: -100, opacity: 0 },
        visible: {
          x: 0,
          opacity: 1,
          transition: {
            delay,
            duration: 0.5,
          },
        },
      };

const Hero = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-neutral-200 bg-white pb-10 pt-4 sm:pt-6 lg:pb-14 lg:pt-8"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column — 50% width on desktop matching reference */}
          <div className="lg:col-span-6">
            <motion.h1
              id="hero-heading"
              variants={container(0, reducedMotion)}
              initial="hidden"
              animate="visible"
              className="text-3xl font-light tracking-tight text-black sm:text-4xl lg:text-5xl"
            >
              Lwin Moe Aung
            </motion.h1>

            <motion.span
              variants={container(0.35, reducedMotion)}
              initial="hidden"
              animate="visible"
              className="mt-3 inline-block bg-gradient-to-r from-purple-500 via-gray-600 to-blue-500 bg-clip-text text-xl font-light tracking-tight text-transparent lg:text-2xl"
            >
              Full Stack Developer
            </motion.span>

            <motion.p
              variants={container(0.65, reducedMotion)}
              initial="hidden"
              animate="visible"
              className="my-4 max-w-xl text-sm font-light leading-relaxed tracking-tight text-neutral-600 sm:text-[15px]"
            >
              {HERO_CONTENT}
            </motion.p>

            <motion.div
              variants={container(0.95, reducedMotion)}
              initial="hidden"
              animate="visible"
              className="mt-6 flex items-center"
            >
              <motion.button
                type="button"
                whileHover={
                  reducedMotion
                    ? undefined
                    : {
                        scale: 1.05,
                        boxShadow: "0 4px 20px rgba(168,85,247,0.25)",
                      }
                }
                whileTap={reducedMotion ? undefined : { scale: 0.95 }}
                onClick={() => window.dispatchEvent(new Event("open-chatbot"))}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 px-5 py-2.5 shadow-md transition-shadow hover:shadow-lg cursor-pointer"
              >
                <BsChatDotsFill className="text-white" size={14} aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-white">
                  Let&apos;s Chat
                </span>
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
              </motion.button>
            </motion.div>
          </div>

          {/* Right original color portrait — 50% width natural 3:2 landscape like reference */}
          <motion.div
            initial={reducedMotion ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={reducedMotion ? { duration: 0 } : { delay: 0.65, duration: 0.9 }}
            className="lg:col-span-6 lg:pl-4"
          >
            <div className="relative mx-auto w-full">
              <motion.div
                whileHover={reducedMotion ? undefined : { scale: 1.03 }}
                whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg"
              >
                <picture>
                  <source srcSet={profilePicWebp} type="image/webp" />
                  <img
                    src={profilePicFallback}
                    alt="Lwin Moe Aung - Full Stack Developer"
                    width={800}
                    height={533}
                    fetchPriority="high"
                    className="h-auto w-full object-cover"
                  />
                </picture>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
