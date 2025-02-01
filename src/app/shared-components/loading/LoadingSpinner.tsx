import { motion } from "motion/react";
import React from "react";

const LoadingSpinner = () => {
  return (
    <motion.div
      style={{
        border: "2px solid black",
        borderTop: "2px solid transparent",
        borderRadius: "50%",
        width: "20px",
        height: "20px",
        margin: "auto",
      }}
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: 1,
        repeat: Infinity, // Repeats infinitely
        ease: "linear", // Smooth continuous rotation
      }}
    />
  );
};

export default LoadingSpinner;
