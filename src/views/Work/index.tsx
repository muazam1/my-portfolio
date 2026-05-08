// React
import { useEffect, useState } from "react";
// Firebase
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
// Icons
import { AiFillEye, AiFillGithub } from "react-icons/ai";
// Framer motion
import { motion } from "framer-motion";
// Custom
import AppWrap from "../../wrapper/AppWrap";
import MotionWrap from "../../wrapper/MotionWrap";
// Styles
import "./Work.scss";
const Work = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Listen to Firebase
    const unsub = onSnapshot(collection(db, "projects"), (snapshot) => {
      const fireProjects = snapshot.docs.map(doc => doc.data());
      const getOrder = (o: any) => (o === undefined || o === null || o === "" || o === 0) ? 9999 : Number(o);
      fireProjects.sort((a: any, b: any) => getOrder(a.order) - getOrder(b.order));
      setProjects(fireProjects as any);
    }, (error) => {
      console.log("Firebase error:", error);
    });

    return () => unsub();
  }, []);

  return (
    <div className="work-section">
      <div className="section-header">
        <h2 className="head-text">
          Featured <span>Projects</span>
        </h2>
      </div>

      <motion.div
        className="app__work-portfolio"
      >
        {projects?.map((work: any, index: number) => (
          <div className="app__work-item glass" key={index}>
            <div 
              className="app__work-img app__flex"
              onClick={() => window.open("https://github.com/muazam1", "_blank")}
            >
              <img src={work?.image} alt={work?.title} />

              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{
                  duration: 0.25,
                  ease: "easeInOut",
                  staggerChildren: 0.5,
                }}
                className="app__work-hover app__flex"
              >
                {work?.link?.length > 0 && (
                  <a href={work.link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                    <motion.div
                      whileInView={{ scale: [0, 1] }}
                      whileHover={{ scale: [1, 0.9] }}
                      transition={{ duration: 0.25 }}
                      className="app__flex"
                    >
                      <AiFillEye />
                    </motion.div>
                  </a>
                )}
                {work?.github?.length > 0 && (
                  <a href={work.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                    <motion.div
                      whileInView={{ scale: [0, 1] }}
                      whileHover={{ scale: [1, 0.9] }}
                      transition={{ duration: 0.25 }}
                      className="app__flex"
                    >
                      <AiFillGithub />
                    </motion.div>
                  </a>
                )}
              </motion.div>
            </div>

            <div className="app__work-content app__flex">
              <h4 className="bold-text">{work.title}</h4>
              <p className="p-text" style={{ marginTop: 10 }}>
                {work.description}
              </p>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default AppWrap(
  MotionWrap(Work, "app__works"),
  "work",
  "app__primarybg"
);
