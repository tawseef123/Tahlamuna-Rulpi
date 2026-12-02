import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { testimonials } from "../constants";

const FeedbackCard = ({ testimonial, name, designation, company, image }) => (
  <motion.div
    variants={fadeIn("right", "spring", 0.5, 0.75)}
    className="flex flex-row items-center gap-6 bg-white shadow-lg p-6 rounded-lg hover:shadow-2xl transition-shadow duration-300"
    style={{
      backgroundColor: "rgba(255, 255, 255, 0.18)",
      border: "1px solid #ddd",
    }}
  >
    <div>
      <p className="text-gray-700 text-[20px] italic">"{testimonial}"</p>
      <div className="mt-4"></div>
    </div>
  </motion.div>
);

const Feedbacks = () => {
  return (
    <div className="mt-12">
      <div
        className={`rounded-lg ${styles.padding}`}
        style={{
          backgroundColor: "rgba(0, 0, 0, 0)",
          color: "#fff",
          textAlign: "center",
        }}
      >
        <motion.div variants={textVariant()}>
          <p className={`${styles.sectionSubText} text-center text-gray-300`}>
            Take a look at my
          </p>
          <h2 className={`${styles.sectionHeadText} text-center text-white`}>
            Thesis Articles
          </h2>
        </motion.div>
      </div>
      <div className="flex flex-row gap-6 overflow-x-auto mt-8 p-4">
        {testimonials.map((testimonial, index) => (
          <FeedbackCard key={testimonial.name} {...testimonial} />
        ))}
      </div>
      <div className="mt-8 text-center">
  <a
    href="https://drive.google.com/file/d/13faUCrq0bysiK6ch4kIyKnMkowRT1OkW/view?usp=drive_link" // Replace with your actual Google Drive link
    target="_blank"
    rel="noopener noreferrer"
    className="inline-block bg-white text-purple-600 font-medium py-2 px-4 rounded-lg border border-purple-600 hover:bg-purple-600 hover:text-white transition-colors duration-300"
  >
    View Full Thesis Paper
  </a>
</div>

    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
