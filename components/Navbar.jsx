import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { logo, menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
  className={`${
    styles.paddingX
  } w-full flex items-center py-3 fixed top-0 z-20 transition-all duration-300`}
  style={{
    backgroundColor: scrolled ? "rgba(245, 149, 222, 0.6)" : "rgba(147, 19, 130, 0.11)", // Light lavender color
    boxShadow: scrolled ? "0 4px 10px rgba(55, 30, 220, 0.71)" : "none", // Optional shadow when scrolled
  }}
>
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="https://www.youtube.com/@cherrygamingTRx/videos"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            
          }}
        >
          <img src={logo} alt="logo" className="w-10 h-10 object-contain" />
          <p className="text-pink-700 text-[18px] font-bold cursor-pointer flex">
  <a 
    href="https://www.youtube.com/@cherrygamingTRx" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="sm:block hidden text-purple-600 hover:text-pink-600"
  >
    Cherry Gaming
  </a>
</p>

        </Link>

        <ul className="list-none hidden sm:flex flex-row gap-10 items-center">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className={`${
                active === nav.title ? "text-pink-600" : "text-purple-500"
              } hover:text-pink-600 text-[18px] font-medium cursor-pointer`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}

          {/* Social Media Links */}
          <li className="flex gap-4 items-center">
            <a
              href="https://github.com/TahRulpi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-500 hover:text-pink-600 text-[20px]"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/tahlamuna-rulpi-1ab164227/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-500 hover:text-pink-600 text-[20px]"
            >
              <i className="fab fa-linkedin"></i>
            </a>
            <a
              href="https://rulpi10.itch.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-500 hover:text-pink-600 text-[20px]"
            >
              <i className="fab fa-itch-io"></i>
            </a>
          </li>
        </ul>

        <div className="sm:hidden flex flex-1 justify-end items-center">
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain"
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 bg-gradient-to-r from-pink-200 to-purple-200 absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl`}
          >
            <ul className="list-none flex justify-end items-start flex-1 flex-col gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-medium cursor-pointer text-[16px] ${
                    active === nav.title ? "text-pink-600" : "text-purple-500"
                  }`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
              {/* Social Media Links */}
              <li className="flex gap-4 items-center mt-4">
                <a
                  href="https://github.com/TahRulpi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-500 hover:text-pink-600 text-[20px]"
                >
                  <i className="fab fa-github"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/tahlamuna-rulpi-1ab164227/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-500 hover:text-pink-600 text-[20px]"
                >
                  <i className="fab fa-linkedin"></i>
                </a>
                <a
                  href="https://rulpi10.itch.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-500 hover:text-pink-600 text-[20px]"
                >
                  <i className="fab fa-itch-io"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
