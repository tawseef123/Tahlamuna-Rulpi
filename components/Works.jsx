import React from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";
import { FaItchIo, FaYoutube } from "react-icons/fa";

import { styles } from "../styles";
import { github } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  source_code_link,
  itch_io_link,
  youtube_link,
}) => {
  return (
    <motion.div variants={fadeIn("up", "spring", index * 0.5, 0.75)}>
      <Tilt
        options={{
          max: 25,
          scale: 1.05,
          speed: 450,
        }}
        className="p-5 rounded-2xl sm:w-[360px] w-full bg-gradient-to-b from-[#FF69B4] to-white shadow-lg"
      >
        <div className="relative w-full h-[230px]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover rounded-2xl"
          />
          <div className="absolute inset-0 flex justify-end items-end gap-2 m-3">
            {source_code_link && (
              <div
                onClick={() => window.open(source_code_link, "_blank")}
                className="w-10 h-10 rounded-full flex justify-center items-center bg-black shadow-lg cursor-pointer"
              >
                <img
                  src={github}
                  alt="source code"
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            )}
            {itch_io_link && (
              <div
                onClick={() => window.open(itch_io_link, "_blank")}
                className="w-10 h-10 rounded-full flex justify-center items-center bg-white shadow-lg cursor-pointer"
              >
                <FaItchIo className="text-black w-5 h-5" />
              </div>
            )}
            {youtube_link && (
              <div
                onClick={() => window.open(youtube_link, "_blank")}
                className="w-10 h-10 rounded-full flex justify-center items-center bg-white shadow-lg cursor-pointer"
              >
                <FaYoutube className="text-red-500 w-5 h-5" />
              </div>
            )}
          </div>
        </div>
        <div className="mt-5">
          <h3 className="text-black font-bold text-[24px]">{name}</h3>
          <p className="mt-2 text-gray-700 text-[14px] leading-6">
            {description}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <p
              key={`${name}-${tag.name}`}
              className={`text-[14px] ${tag.color}`}
            >
              #{tag.name}
            </p>
          ))}
        </div>
      </Tilt>
    </motion.div>
  );
};

const Works = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center text-gray-300`}>
          My work
        </p>
        <h2 className={`${styles.sectionHeadText} text-center text-white`}>
          Games & Projects
        </h2>
      </motion.div>

      <div className="w-full flex justify-center">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-3 text-gray-300 text-[17px] max-w-3xl leading-[30px] text-center"
        >
          Explore my projects that showcase skills in game development, problem-solving, and working with advanced technologies. These projects include descriptions and links to source codes and live demos.
        </motion.p>
      </div>

      <div className="mt-20 flex flex-wrap justify-center gap-7">
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "");
