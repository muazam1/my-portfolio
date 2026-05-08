// React
import { useEffect, useState } from "react";
// Firebase
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
// MUI
import { Box } from "@mui/material";
// Framer Motion
import { motion } from "framer-motion";
// Custom
import AppWrap from "../../wrapper/AppWrap";
import MotionWrap from "../../wrapper/MotionWrap";
// CSS
import "./About.scss";

const About = () => {
  const [expertise, setExpertise] = useState<any[]>([]);

  useEffect(() => {
    // Listen to Firebase
    const unsub = onSnapshot(collection(db, "expertise"), (snapshot) => {
      const expData = snapshot.docs.map(doc => doc.data());
      const getOrder = (o: any) => (o === undefined || o === null || o === "" || o === 0) ? 9999 : Number(o);
      expData.sort((a: any, b: any) => getOrder(a.order) - getOrder(b.order));
      setExpertise(expData);
    }, (error) => {
      console.log("Firebase error:", error);
    });

    return () => unsub();
  }, []);

  return (
    <Box className="about-section">
      <div className="section-header">
        <h2 className="head-text">
          My <span>Expertise</span>
        </h2>
        <p className="p-text section-subtitle">
          Hands-on experience in responsive websites, cross-platform mobile apps, and AI-agent-based
          applications.
        </p>
      </div>

      <div className="app__profiles">
        {expertise?.map((about: any, index: number) => (
          <motion.div
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 50 }}
            whileHover={{ y: -10 }}
            transition={{ duration: 0.5, delay: index * 0.1, type: "tween" }}
            className="app__profile-item glass"
            key={about.title + index}
          >
            <div className="card-image-wrapper">
              <img src={about.image} alt={about.title} />
            </div>
            <div className="card-content">
              <h2 className="bold-text">{about.title}</h2>
              <p className="p-text">{about.description}</p>
            </div>
            
            {/* Glowing border effect on hover */}
            <div className="hover-glow"></div>
          </motion.div>
        ))}
      </div>
    </Box>
  );
};

export default AppWrap(
  MotionWrap(About, "app__about"),
  "about",
  "app__primarybg"
);
