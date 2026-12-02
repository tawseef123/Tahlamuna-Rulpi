import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

const generateSnowflakes = (count) => {
  const snowflakes = [];
  for (let i = 0; i < count; i++) {
    const size = Math.random() * 3 + 1; // Smaller size for snowflakes (1 to 4)
    const positionX = Math.random() * 100; // Random position in X axis
    const positionY = Math.random() * 100; // Random position in Y axis
    const speedY = Math.random() * 1 + 0.5; // Speed of vertical fall
    const driftX = Math.random() * 0.5 - 0.25; // Slight horizontal drift (small random values)

    snowflakes.push({ size, positionX, positionY, speedY, driftX });
  }
  return snowflakes;
};

const Hero = () => {
  const snowflakes = generateSnowflakes(200); // Increase the number of snowflakes

  return (
    <section
      className={`relative w-full h-screen mx-auto`}
      style={{
        background: "linear-gradient(to bottom, #FFC0CB, #800080)", // Pink to purple gradient background
      }}
    >
      <div
        className={`absolute inset-0 top-[120px] max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#FF69B4]" /> {/* Hot pink circle */}
          <div
            className="w-1 sm:h-80 h-40"
            style={{
              background: "linear-gradient(to bottom, #FFC0CB, #800080)", // Pink to purple gradient bar
            }}
          />
        </div>

        <div>
          <h1 className={`${styles.heroHeadText}`} style={{ color: "#FFD1DC" }}>
            Hi, I'm <span className="text-[#800080]">Rulpi</span> {/* Purple name */}
          </h1>
          <p
            className={`${styles.heroSubText} mt-2`}
            style={{ color: "#FFD1DC" }} // Light pink text
          >
            I make fun Unity games and design <br className="sm:block hidden" />
            working on a solid backend for smooth<br className="sm:block hidden" />
            experiences!
          </p>
        </div>
      </div>

      {/* Snowfall animations */}
      <div className="absolute top-0 left-0 w-full h-full">
        {snowflakes.map((snowflake, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full bg-white"
            style={{
              width: `${snowflake.size}px`,
              height: `${snowflake.size}px`,
              top: `${snowflake.positionY}%`,
              left: `${snowflake.positionX}%`,
            }}
            animate={{
              y: [
                snowflake.positionY + "%", 
                100, // Snowflakes will fall to the bottom
              ],
              x: [
                snowflake.positionX + "%", 
                snowflake.positionX + snowflake.driftX * 100 + "%", // Slight horizontal drift
              ],
            }}
            transition={{
              duration: snowflake.speedY * 3, // Random duration for each snowflake
              repeat: Infinity,
              repeatType: "loop",
              ease: "linear", // Keep movement constant and smooth
            }}
          />
        ))}
      </div>

      <ComputersCanvas />

      <div className="absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center">
        <a href="#about">
          <div
            className="w-[35px] h-[64px] rounded-3xl border-4 flex justify-center items-start p-2"
            style={{
              borderColor: "#800080", // Purple border
            }}
          >
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 0.8, // Faster duration
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full mb-1"
              style={{
                backgroundColor: "#FF69B4", // Hot pink dot
              }}
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
