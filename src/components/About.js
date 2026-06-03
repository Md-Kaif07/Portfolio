import Timeline from "./Timeline";

function About() {
  return(
    <div id="About" className="flex flex-col w-8/12 mx-auto mt-20 text-white">

      <div className="">
        <div className="mb-8 px-6 py-0.5 w-fit rounded-lg bg-gradient-to-r  from-purple-500 via-blue-500 to-cyan-400 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-200 "></div>
        <h1 className="text-3xl font-bold text-white tracking-wide mb-2">About Me</h1>
        <p className="text-gray-400 text-base leading-relaxed max-w-2xl text-justify">Hi, I’m Md Kaif, currently pursuing a Bachelor's degree in Computer Engineering from Chandigarh University. 
        I have hands-on experience with Front-End technologies such as JavaScript and React.js. 
        I’m actively looking for an internship where I can contribute, learn, and gain practical industry experience.
        </p>
      </div>

       <Timeline />

    </div>
  )
}

export default About;