import { FaGithub, FaBars, FaTimes } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { CiInstagram } from "react-icons/ci";
import { GiMoon } from "react-icons/gi";
import Projects from "./Projects";
import { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex py-4 w-11/12 mx-auto justify-evenly">
      {/* Logo */}
      <div className="flex gap-2 item-center">
        <GiMoon className="text-white text-xl" />
        <p className="text-white text-2xl font-semibold">Portfolio</p>
      </div>

      {/* Project , technology,About section */}
      <div className="hidden md:flex text-white gap-10 text-lg">
        <button
          className="transform transition duration-200 hover:scale-110"
          onClick={() => {
            document
              .getElementById("projects")
              .scrollIntoView({ behavior: "smooth" });
          }}
        >
          Projects
        </button>

        <button
          className="transform transition duration-200 hover:scale-110"
          onClick={() => {
            document
              .getElementById("Technology")
              .scrollIntoView({ behavior: "smooth" });
          }}
        >
          Technology
        </button>

        <button
          className="transform transition duration-200 hover:scale-110"
          onClick={() => {
            document
              .getElementById("About")
              .scrollIntoView({ behavior: "smooth" });
          }}
        >
          About
        </button>
      </div>

      {/* social Media Icons */}
      <div className="hidden md:flex gap-8 text-white text-2xl">
        <FaGithub
          className="transform transition duration-200 hover:scale-110 cursor-pointer"
          onClick={() => window.open("https://github.com/Md-Kaif07")}
        />

        <FaLinkedin
          className="transform transition duration-200 hover:scale-110 cursor-pointer"
          onClick={() =>
            window.open("https://www.linkedin.com/in/md-kaif786/")
          }
        />

        <CiInstagram
          className="transform transition duration-200 hover:scale-110 cursor-pointer"
          onClick={() =>
            window.open("https://www.instagram.com/kaif._.mallick/")
          }
        />
      </div>

      <button
        className="hidden md:block px-4 py-2 rounded-lg bg-gradient-to-r from-[#00E1FF] to-[#0078FF] text-white font-semibold shadow-md hover:scale-105 transition-all duration-200"
        onClick={() => {
          window.open(
            "/Kaif_Resume.pdf",
          );
        }}
      >
        Resume
      </button>

      {/* Icon (ONLY FOR MOBILE) */}
      <div
        className="md:hidden text-3xl text-white cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-[#0b1628] text-white flex flex-col gap-8 px-6 py-10 text-lg z-50 md:hidden">
          {/* MENU LINKS */}
          <div className="flex flex-col gap-6 text-left">
            <button
              className="hover:text-cyan-300 transition"
              onClick={() => {
                setIsOpen(false);
                document
                  .getElementById("projects")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              Projects
            </button>

            <button
              className="hover:text-cyan-300 transition"
              onClick={() => {
                setIsOpen(false);
                document
                  .getElementById("Technology")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              Technology
            </button>

            <button
              className="hover:text-cyan-300 transition"
              onClick={() => {
                setIsOpen(false);
                document
                  .getElementById("About")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              About
            </button>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex gap-6 text-2xl mt-3">
            <FaGithub
              className="cursor-pointer hover:text-cyan-300 transition"
              onClick={() =>
                window.open("https://github.com/Md-Kaif07", "_blank")
              }
            />
            <FaLinkedin
              className="cursor-pointer hover:text-cyan-300 transition"
              onClick={() =>
                window.open("https://www.linkedin.com/in/md-kaif786/", "_blank")
              }
            />
            <CiInstagram
              className="cursor-pointer hover:text-cyan-300 transition"
              onClick={() =>
                window.open(
                  "https://www.instagram.com/kaif._.mallick/",
                  "_blank",
                )
              }
            />
          </div>

          {/* RESUME BUTTON */}
          <button
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#00E1FF] to-[#0078FF] text-white font-semibold shadow-md hover:scale-105 transition self-start"
            onClick={() => window.open("/Kaif_Resume.pdf", "_blank")}
          >
            Resume
          </button>
        </div>
      )}
    </div>
  );
}

export default Header;
