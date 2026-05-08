// React
import { useEffect, useState } from "react";
// Firebase
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase";
// Framer motion
import { motion } from "framer-motion";
// Custom
import AppWrap from "../../wrapper/AppWrap";
import MotionWrap from "../../wrapper/MotionWrap";
// Styles
import "./Skills.scss";

const Skills = () => {
  const [skills, setSkills] = useState<any[]>([]);
  const [experiences, setExperiences] = useState<any[]>([]);

  useEffect(() => {
    // Listen to Firebase Skills
    const unsubSkills = onSnapshot(collection(db, "skills"), (snapshot) => {
      const skillsData = snapshot.docs.map(doc => doc.data());
      const getOrder = (o: any) => (o === undefined || o === null || o === "" || o === 0) ? 9999 : Number(o);
      skillsData.sort((a: any, b: any) => getOrder(a.order) - getOrder(b.order));
      setSkills(skillsData);
    }, (error) => {
      console.log("Firebase error:", error);
    });

    // Listen to Firebase Experiences
    const unsubExp = onSnapshot(collection(db, "experiences"), (snapshot) => {
      const expData = snapshot.docs.map(doc => doc.data());
      expData.sort((a: any, b: any) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
      setExperiences(expData);
    }, (error) => {
      console.log("Firebase error:", error);
    });

    return () => {
      unsubSkills();
      unsubExp();
    };
  }, []);

  const categoryMap = new Map<string, number>();
  skills.forEach((s: any) => {
    const cat = s.category || "General";
    const order = (s.categoryOrder === undefined || s.categoryOrder === null || s.categoryOrder === "" || s.categoryOrder === 0) ? 9999 : Number(s.categoryOrder);
    if (!categoryMap.has(cat) || order < categoryMap.get(cat)!) {
      categoryMap.set(cat, order);
    }
  });

  const sortedCategories = Array.from(categoryMap.entries())
    .sort((a, b) => a[1] - b[1])
    .map(entry => entry[0]);

  return (
    <div className="skills-section">
      <div className="section-header">
        <h2 className="head-text">
          Skills & <span>Experience</span>
        </h2>
      </div>

      <div className="app__skills-container">
        <div className="app__skills-categories-container">
          {sortedCategories.map((category: any) => (
            <div key={category} className="skill-category-wrapper">
              <h3 className="skill-category-heading">{category}</h3>
              <motion.div className="app__skills-list">
                {skills.filter(s => (s.category || "General") === category).map((skill: any, index: number) => (
                  <motion.div
                    whileInView={{ opacity: [0, 1] }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="app__skills-item app__flex glass"
                    key={skill.name + index}
                  >
                    <div className="app__flex skill-icon-wrapper" style={{ backgroundColor: skill.bgColor }}>
                      <img src={skill.icon} alt={skill.name} />
                    </div>
                    <p className="p-text">{skill.name}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          ))}
        </div>

        <div className="app__skills-exp">
          {experiences?.map((experience: any, index: number) => (
            <motion.div
              className="app__skills-exp-item"
              key={experience.title + index}
            >
              <div className="app__skills-exp-year">
                <p className="bold-text">
                  {new Date(experience.startDate).getFullYear()} -{" "}
                  {experience.isCurrent
                    ? "Present"
                    : new Date(experience.endDate).getFullYear()}
                </p>
              </div>

              <motion.div
                whileInView={{ opacity: [0, 1], x: [-50, 0] }}
                transition={{ duration: 0.5 }}
                className="app__skills-exp-works"
              >
                <div className="app__skills-exp-work glass">
                  <h4 className="bold-text">{experience.title}</h4>
                  <p className="p-text company">{experience.company}</p>
                  <p className="p-text description">
                    {experience.description}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AppWrap(
  MotionWrap(Skills, "app__skills"),
  "skills",
  "app__whitebg"
);
