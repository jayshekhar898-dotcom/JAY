import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../utils/motion";
import SectionWrapper from "../hoc/SectionWrapper";

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className="sm:text-[18px] text-[14px] text-secondary uppercase tracking-wider">Introduction</p>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px]">Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I am a dynamic professional with a diverse background ranging from human resources to marketing and entrepreneurship. 
        Currently, I am the Founder of Zer02infinity and the proud owner of The FuelStation Punjab. 
        My journey includes leading marketing and brand promotion at Soulflower.in, managing sales operations at Sales Partners India, 
        and handling HR operations at TechMahindra. I graduated from Lovely Professional University, 
        where I built the foundation for my multifaceted career.
      </motion.p>

      <div className="mt-20 flex flex-wrap gap-10">
        {/* We can add some cards here if needed, but for now we keep it simple */}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
