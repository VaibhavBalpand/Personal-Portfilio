import React from 'react'
// import { banner2} from "../../assets/index";
import { banner3} from "../../assets/index";
import resume4 from "../../assets/resume4.pdf";

const RightBanner = () => {
  return (
    <div className="w-full lgl:w-1/2 flex flex-col justify-center items-center relative">
      <img
        className="w-[300px] h-[400px] lgl:w-[450px] lgl:h-[450px] z-10"
        src={banner3}
        alt="banner2"
      />
      
      <div className="absolute bottom-0 w-[350px] h-[300px] lgl:w-[380px] lgl:h-[450px] bg-gradient-to-r from-[#1e2024] to-[#202327] shadow-shadowOne flex justify-center items-center z-0">
        
      </div>
      <a
        href={resume4}
        target="_blank"
        rel="noopener noreferrer"
        className="w-[200px] h-12 bg-[#141518] rounded-lg text-base text-gray-200 tracking-wider uppercase hover:text-white duration-300 border-[1px] border-designColor flex items-center justify-center mt-4 z-20 hover:bg-designColor"
      >
        View Resume
      </a>


    </div>
  );
}

export default RightBanner;