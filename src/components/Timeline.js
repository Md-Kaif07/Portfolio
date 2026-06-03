import { TimelineData } from "./TimelineData";
import { IoCheckmarkDoneOutline } from "react-icons/io5";

function Timeline() {
  return(
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-col4 gap-8 mt-10 px-5">
    {TimelineData.map((item,index)=> (
      <div key={index} className="bg-[#0f1a2b] border border-gray-700 rounded-lg p-4 shadow-md hover:scale-[1.01] transition duration-200">
        <div className="flex gap-3">
           <h3 className="text-lg text-white font-medium tracking-wide">{item.year}</h3>
         <IoCheckmarkDoneOutline className="text-gray-300 text-base" />
        </div>
        <p className="text-gray-400  leading-relaxed max-w-2xl text-sm text-justify"> {item.text}</p>
      </div>
    ))}
  </div>
  )
}

export default Timeline;