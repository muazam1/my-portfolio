// React Imports
import React from "react";
// Framer Motion
import { motion } from "framer-motion";

const MotionWrap = (Component: React.ComponentType<any>, classNames?: string) =>
  function HOC() {
    return (
      <motion.div
        whileInView={{ y: [100, 50, 0], opacity: [0, 0, 1] }}
        transition={{ duration: 0.5 }}
        className={`${classNames} app__flex`}
      >
        <Component />
      </motion.div>
    );
  };

export default MotionWrap;
