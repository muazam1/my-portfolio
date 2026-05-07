// React Imports
import { useState } from "react";
// React Icons
import { HiMenuAlt4, HiX } from "react-icons/hi";
// Framer Motion
import { motion } from "framer-motion";
// Styles
import "./Navbar.scss";

const menuItems = ["home", "about", "work", "skills", "contact"];

const Navbar = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <nav className="app__navbar glass">
      <div className="app__navbar-logo">
        <a href="#home" className="logo-text">
          MQ<span>.</span>
        </a>
      </div>
      
      <ul className="app__navbar-links">
        {menuItems.map((item: string) => (
          <li className="app__flex p-text" key={`link-${item}`}>
            <div />
            <a href={`#${item}`}>{item}</a>
          </li>
        ))}
      </ul>

      <div className="app__navbar-menu">
        <HiMenuAlt4 onClick={() => setToggle(true)} />

        {toggle && (
          <motion.div
            whileInView={{ x: [300, 0] }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="mobile-menu glass"
          >
            <HiX onClick={() => setToggle(false)} />

            <ul>
              {menuItems.map((item: string) => (
                <li key={item}>
                  <a href={`#${item}`} onClick={() => setToggle(false)}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
