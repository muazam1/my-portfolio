// MUI Imports
import { Box } from "@mui/material";
// Custom
import Header from "../../components/Header";
import About from "../About";
import Works from "../Work";
import Skills from "../Skills";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
// Styles
import "../../App.scss";

const Home = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <Box className="app">
        <Navbar />
        <Header />
        <About />
        <Works />
        <Skills />
        <Footer />

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            padding: "8px 0",
            fontSize: "12px",
          }}
        >
          {`Copyright © ${currentYear} Muazam. All rights reserved.`}
        </Box>
      </Box>
    </>
  );
};

export default Home;
