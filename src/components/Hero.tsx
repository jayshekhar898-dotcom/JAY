import { motion } from "framer-motion";
import AbstractShapeCanvas from "./canvas/AbstractShape";
import { fadeIn, textVariant, staggerContainer } from "../utils/motion";

const Hero = () => {
  return (
    <section className={`relative w-full h-screen mx-auto`}>
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto sm:px-16 px-6 flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-5 h-5 rounded-full bg-accent" 
          />
          <motion.div 
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.4 }}
            className="w-1 sm:h-80 h-40 violet-gradient origin-top" 
          />
        </div>

        <motion.div
          variants={staggerContainer()}
          initial="hidden"
          animate="show"
        >
          <motion.h1 
            variants={textVariant(0.3)}
            className={`font-black text-white lg:text-[80px] sm:text-[60px] xs:text-[50px] text-[40px] lg:leading-[98px] mt-2`}
          >
            Hi, I'm{" "}
            <motion.span 
              initial={{ opacity: 0, y: 20, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.8, type: "spring", stiffness: 300 }}
              className="text-accent inline-block origin-bottom-left"
            >
              Jay
            </motion.span>
          </motion.h1>
          <motion.p 
            variants={fadeIn("up", "tween", 0.6, 1)}
            className={`text-[#dfd9ff] font-medium lg:text-[30px] sm:text-[26px] xs:text-[20px] text-[16px] lg:leading-[40px] mt-2`}
          >
            Founder of Zer02infinity <br className="sm:block hidden" />
            and Cafe Owner of The FuelStation Punjab
          </motion.p>
        </motion.div>
      </div>

      <AbstractShapeCanvas />

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
