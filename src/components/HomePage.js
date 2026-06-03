import MyPic from "./myPic.jpg";

function HomePage() {
  return (
    <div className="flex flex-col-reverse md:flex-row mt-20 w-9/12 mx-auto items-center justify-between gap-10">
      <div className="flex flex-col gap-5 max-w-xl text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
          Welcome To <br />
          <span className="text-blue-400">My Personal Portfolio</span>
        </h1>

        <p className="text-gray-300 text-base md:text-lg leading-relaxed text-justify">
          I’m Md Kaif — a passionate Web Developer and Computer Science student.
          I love building clean, responsive, and user-friendly websites using
          modern web technologies. I enjoy turning ideas into real projects and
          continuously improving my skills through hands-on learning and
          personal practice. I’m currently exploring frontend development using
          HTML, CSS, JavaScript, Tailwind, and React, and I aim to expand into
          full-stack development soon. I’m also working on improving my
          problem-solving skills and understanding core programming concepts.
        </p>

        <button
          className="
           px-6 py-3 w-fit mx-auto md:mx-0 rounded-lg
           bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400
          text-white font-semibold shadow-lg
            hover:scale-105 transition-all duration-200
          "
        >
          Learn More{" "}
        </button>

        <div className="hidden md:block px-6 py-0.5 w-fit rounded-lg bg-gradient-to-r  from-purple-500 via-blue-500 to-cyan-400 text-white font-semibold shadow-lg hover:scale-105 transition-all duration-200"></div>
      </div>

      <div className="p-[3px] rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400">
        <img
          src={MyPic}
          alt="Profile Picture"
          className="w-[260px] sm:w-[300px] md:w-[380px] h-[340px] sm:h-[410px] md:h-[450px] rounded-2xl shadow-xl object-cover opacity-90 "
          style={{ filter: "brightness(0.85) contrast(1.05)" }}
        />
      </div>
    </div>
  );
}

export default HomePage;
