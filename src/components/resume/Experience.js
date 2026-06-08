import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="py-12 font-titleFont flex flex-col gap-10"
    >
      <div className="w-full">
        <h2 className="text-3xl md:text-4xl font-bold">Internship</h2>

        <div className="mt-8 lg:mt-14 w-full border-l-[1px] border-l-black border-opacity-30 flex flex-col gap-10">
          {/* First Experience */}
          <div className="w-full max-w-[650px] ml-6">
            <ResumeCard
              title="ENVISION INSTITUTE  PUNE"
              subTitle="DOMAIN: JAVA FULL STACK "
              result="VIRTUALLY"
              des="I am currently learning Java Full Stack Development, gaining hands-on experience in frontend technologies, backend development using Java, and database management to build complete, scalable web applications."
            />
          </div>

          {/* Second Experience */}
          <div className="w-full max-w-[650px] ml-6">
            <ResumeCard
              title="OASIS INFOBYTE"
              subTitle="DOMAIN: WEB DEVELOPMENT AND DESIGNING"
              result="VIRTUALLY"
              des="During my internship at OASIS INFOBYTE, I focused on web development and design, creating user-friendly and visually appealing websites.This internship further strengthened my skills in HTML, CSS, JavaScript, and responsive web design while working on real-world tasks."
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Experience;
