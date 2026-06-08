import React from "react";
import Title from "../layouts/Title";
import { projectOne, projectTwo, projectThree, temperature, gimini ,projectfour} from "../../assets/index";
import ProjectsCard from "./ProjectsCard";

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex justify-center items-center text-center">
        <Title
          title="VISIT MY PORTFOLIO AND KEEP YOUR FEEDBACK"
          des="My Projects"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">
        
        <ProjectsCard
          title="Advanced Temperature Converter"
          des="Developed a web-based temperature converter using HTML, CSS, and JavaScript. The tool converts Celsius to Fahrenheit and Kelvin, and vice versa, with a user-friendly interface and responsive design."
          src={temperature}
          githubLink="https://github.com/VaibhavBalpand/Temperature-Convertor"
          liveLink="https://vaibhavbalpand.github.io/Temperature-Convertor/"
        />
         <ProjectsCard
          title="E-Commerce Website"
          des="Developed a responsive e-commerce website for men’s and women’s clothing using HTML, CSS, JavaScript, Bootstrap, and React. The website allows users to browse products, view details, and enjoy a smooth shopping experience with a modern UI."
          src={projectfour}
          githubLink="https://github.com/VaibhavBalpand/React-Project-1---E-Commerce-Website"
          liveLink="https://react-project-1-e-commerce-website-pied.vercel.app/"
        />
        <ProjectsCard
          title="Cafe's Website"
          des="A simple web app for ordering food online, built with HTML and CSS. It offers an easy-to-navigate interface for browsing menus and placing orders."
          src={projectTwo}
          githubLink="https://github.com/VaibhavBalpand/Cafe-Website"
          liveLink="https://vaibhavbalpand.github.io/Cafe-Website/"
        />
        <ProjectsCard
          title="Age Calculator"
          des="The Age Calculator, built with React, lets users quickly determine their age by entering their date of birth. It uses React's state management for real-time results and has an intuitive interface."
          src={projectOne}
          githubLink="https://github.com/VaibhavBalpand/Age-Calculator"
          liveLink="https://vaibhavbalpand.github.io/Age-Calculator/"
        />
        <ProjectsCard
          title="Gemini ChatBot"
          des="Developed an AI-powered chatbot using Python and NLP, capable of understanding and responding to user queries with context-aware answers."
          src={gimini}
          githubLink="https://github.com/VaibhavBalpand/Gimini-Chatbot"
          liveLink="https://gimini-chatbot-26z76q94hztxppqhrabynm.streamlit.app/"
        />
        <ProjectsCard
          title="BMI Calculator"
          des="BMI Calculator is a React-based app for calculating Body Mass Index. It provides instant BMI feedback with a user-friendly interface, showcasing my React skills and component design."
          src={projectThree}
          githubLink="https://github.com/VaibhavBalpand/BMI-Calculator"
          liveLink="https://bmi-calculator-phi-tan.vercel.app/"
        />
        
        
      </div>
    </section>
  );
};

export default Projects;
