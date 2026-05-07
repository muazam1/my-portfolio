// Framer Motion Imports
import { motion } from "framer-motion";
// Custom Imports
import AppWrap from "../../wrapper/AppWrap";
// Assets
import { profile as defaultProfile } from "../../assets";
// Firebase
import { db } from "../../firebase";
import { doc, onSnapshot } from "firebase/firestore";
import { useState, useEffect } from "react";
// Styles
import "./Header.scss";
import { useTranslation } from "react-i18next";
import { HiArrowRight } from "react-icons/hi";

const HeaderContent = () => {
  const { t }: any = useTranslation();
  const staticData = t("translation")?.firstSection;
  const [profileData, setProfileData] = useState<any>(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "profile", "main"), (docSnap) => {
      if (docSnap.exists()) {
        setProfileData(docSnap.data());
      }
    });
    return () => unsub();
  }, []);

  // Use dynamic data if available, otherwise fallback to static data
  const displayData = {
    greeting: profileData?.greeting || staticData?.greeting,
    name: profileData?.name || staticData?.profileName,
    titleOne: profileData?.titleOne || staticData?.titleOne,
    titleTwo: profileData?.titleTwo || staticData?.titleTwo,
    description: profileData?.description || "I'm a passionate developer dedicated to building modern digital solutions.",
    profileImage: profileData?.profileImage || defaultProfile
  };

  return (
    <div className="app__header app__flex">
      <motion.div
        whileInView={{ y: [100, 0], opacity: [0, 1] }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="app__header-info"
      >
        <div className="app__header-content">
          <p className="greeting-text">{displayData.greeting}</p>
          <h1 className="head-text">
            <span>{displayData.name}</span>
          </h1>

          <p className="description-text">
            I'm a passionate <strong>{displayData.titleOne}</strong> based in Pakistan, dedicated to <strong>{displayData.titleTwo}</strong>. {displayData.description}
          </p>

          <div className="cta-container">
            <a href="#contact" className="primary-btn">
              Let's Talk <HiArrowRight />
            </a>
            <a href="#work" className="secondary-btn">
              View Portfolio
            </a>
          </div>
        </div>
      </motion.div>

      <motion.div
        whileInView={{ opacity: [0, 1], scale: [0.9, 1] }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
        className="app__header-image-container"
      >
        <div className="image-wrapper glass">
          <img src={displayData.profileImage} alt={displayData.name} className="hero-profile-img" />
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="floating-badge badge-1 glass"
        >
          <img src={staticData?.skillOneImage} alt="Skill 1" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="floating-badge badge-2 glass"
        >
          <img src={staticData?.skillTwoImage} alt="Skill 2" />
        </motion.div>

        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="floating-badge badge-3 glass"
        >
          <img src={staticData?.skillThreeImage} alt="Skill 3" />
        </motion.div>

        {/* Abstract Glowing Background */}
        <div className="glow-circle top-right"></div>
        <div className="glow-circle bottom-left"></div>
      </motion.div>
    </div>
  );
};

const WrappedHeader = AppWrap(HeaderContent, "home");

export default WrappedHeader;
