import React from "react";
import { motion } from "framer-motion";

const SkillCategory = ({ title, skills }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="relative p-6 rounded-2xl 
                 bg-gradient-to-br from-[#1f2125] to-[#15171b]
                 border border-white/10 
                 shadow-lg hover:shadow-designColor/30
                 group overflow-hidden"
    >
      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-designColor/20 to-purple-500/20 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />

      <h3 className="relative text-lg font-semibold text-designColor mb-4 tracking-wide">
        {title}
      </h3>

      <div className="relative flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 text-sm rounded-full 
                       bg-black/40 border border-white/10
                       text-gray-200 hover:text-designColor
                       hover:border-designColor/50
                       transition-all duration-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.6 } }}
      className="w-full"
    >
      {/* Header */}
      <div className="py-12 font-titleFont text-center">
        <p className="text-sm text-designColor tracking-[4px] uppercase">
          Expertise
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mt-2">
          Technical Skills
        </h2>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        <SkillCategory
          title="Frontend"
          skills={["HTML", "CSS", "JavaScript", "Bootstrap", "React"]}
        />
        <SkillCategory
          title="Backend"
          skills={["Node.js", "Express.js"]}
        />
        <SkillCategory
          title="Frameworks & UI"
          skills={["Qt (Quick)", "QML"]}
        />
        <SkillCategory
          title="Programming Languages"
          skills={["C", "C++", "Java"]}
        />
        <SkillCategory
          title="Database"
          skills={["MongoDB", "MySQL"]}
        />
        <SkillCategory
          title="Concepts"
          skills={["DSA", "OOPs", "DBMS", "SQL", "OS"]}
        />
        <SkillCategory
          title="Tools & Platforms"
          skills={["Git", "GitHub", "AWS"]}
        />
      </div>
    </motion.div>
  );
};

export default Skills;