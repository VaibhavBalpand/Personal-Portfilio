import React from 'react';
import { motion } from 'framer-motion';
import ResumeCard from './ResumeCard';

const Education = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col lg:flex-row gap-10 lg:gap-20"
    >
      {/* Part One */}
      <div className="w-full lg:w-1/2">
        <div className="py-6 lg:py-12 font-titleFont flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold">Education Quality</h2>
        </div>
        <div className="mt-6 lg:mt-14 w-full lg:w-[800px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
          <ResumeCard
            title="BTech in Information Technology"
            subTitle="Government College of Engineering Amravati (2025)"
            result="8.71 CGPA"
            des="Pursuing a BTech in Information Technology with a strong foundation in computer science and technology. Covers essential areas like software development, data structures, and network systems."
          />
          <ResumeCard
            title="Diploma In Information Technology"
            subTitle="Government Polytechnic Nagpur (2022)"
            result="92.05%"
            des="Earned a Diploma in Information Technology, focusing on essential IT skills and concepts. Gained practical experience in software development, database management, and web development."
          />
          <ResumeCard
            title="Secondary School Education"
            subTitle="Kesrimal Paliwal Vidyalaya Parseoni (2019)"
            result="86.20%"
            des="Completed secondary education with a strong focus on foundational subjects, including mathematics, science, and languages."
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Education;
