import React from "react";
import { motion } from "framer-motion";
import certi1 from "../../assets/certi1.jpg";
import certi2 from "../../assets/certi2.jpg";
import certi3 from "../../assets/certi3.jpg";
import certi4 from "../../assets/certi4.jpg";
import certi5 from "../../assets/certi5.jpg";

const Achievement = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="py-12 font-titleFont flex flex-wrap gap-10 justify-center"
    >
      {/* First Row */}
      <img
        src={certi1}
        alt="Achievement"
        className="w-[400px] h-auto object-cover rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105"
      />
      <img
        src={certi2}
        alt="Achievement"
        className="w-[400px] h-auto object-cover rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105"
      />
      <img
        src={certi3}
        alt="Achievement"
        className="w-[400px] h-auto object-cover rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105"
      />

      {/* Second Row */}
      <img
        src={certi4}
        alt="Achievement"
        className="w-[400px] h-auto object-cover rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105"
      />
      <img
        src={certi5}
        alt="Achievement"
        className="w-[400px] h-auto object-cover rounded-lg shadow-lg transition-transform duration-300 ease-in-out hover:scale-105"
      />
    </motion.div>
  );
};

export default Achievement;
