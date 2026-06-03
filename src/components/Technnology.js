import React from "react";
import { FaReact } from "react-icons/fa";
import { FaDatabase } from "react-icons/fa";
import { SiCodingninjas } from "react-icons/si";

function Technology() {
  return(
  <div id="Technology" className="w-8/12 mx-auto mt-10 flex flex-col">
    
    <div className=" ">
       
       <div className="mb-8 px-6 py-0.5 w-fit rounded-lg bg-gradient-to-r  from-purple-500 via-blue-500 to-cyan-400 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-200 "></div>

      <h2 className="text-3xl font-bold text-white tracking-wide mb-2 text">Technnologies</h2>
      <p className="text-gray-400 text-base leading-relaxed max-w-2xl text-justify"> I've worked with a range of technologies in the web development world and have command on some programming languages</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-14 text-white mt-10">

      <div className="flex flex-col">
        <FaReact  className="text-4xl text-gray-300 mb-3"/>
        <h2 className="text-xl font-semibold mb-1">Front-End</h2>
        <p className="text-gray-400 text-sm leading-relaxed">Experience with JavaScript and have command on React.js</p>
      </div>

       <div className="flex flex-col">
         <FaDatabase className="text-4xl text-gray-300 mb-3" />
         <h2 className="text-xl font-semibold mb-1">Back-End</h2>
         <p className="text-gray-400 text-sm leading-relaxed">Experience with Sql(Databases)</p>
       </div>

       <div className="flex flex-col">
        <SiCodingninjas className="text-4xl text-gray-300 mb-3" />
        <h2 className="text-xl font-semibold mb-1">Programming Languages</h2>
        <p className="text-gray-400 text-sm">C</p>
        <p className="text-gray-400 text-sm">C++</p>
        <p className="text-gray-400 text-sm">JavaScript</p>
       </div>

    </div>

  </div>)
}

export default Technology;