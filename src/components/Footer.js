function Footer() {
return(
<div className="w-8/12 mx-auto py-8">

    <div className="mt-10 h-[4px] px-6 py-.5 w-fit rounded-lg bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400"></div>

    <div className="w-full mx-auto h-[2px] bg-gray-700 rounded-full mt-10"></div>


    <div className="flex flex-col md:flex-row justify-between md:justify-evenly items-start md:items-center gap-8 mt-8 text-white">

      <div className="flex flex-col gap-3 text-gray-300 text-base  leading-relaxed max-w-2xl">
        <p className="font-semibold text-white">Call</p>
        <p className="hover:text-blue-400 cursor-pointer transition">+91 6200014079</p>
      </div>

     <div className="flex flex-col gap-3 text-gray-300 text-base leading-relaxed max-w-2xl">
      <p className="font-semibold text-white">Email</p>
      <p className="hover:text-blue-400 cursor-pointer transition"
      onClick={()=>
        window.location.href = "mailto:kaifmallickttm@gmail.com"
      }
      >kaifmallickttm@gmail.com</p>
     </div>

    </div>



</div>)
}

export default Footer;