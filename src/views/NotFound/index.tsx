// React Imports
import { useNavigate } from "react-router-dom";
// React Icons
import { FaExclamationTriangle } from "react-icons/fa";
// MUI Imports
import { Box, Button, Typography } from "@mui/material";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        height: "75vh",
      }}
    >
      <Box sx={{ width: "300px", textAlign: "center" }}>
        <FaExclamationTriangle style={{ color: "#64748b", fontSize: "5em" }} />
        <h1>404</h1>
        <Typography 
          variant="h6" 
          sx={{ 
            marginBottom: "30px",
            fontSize: "15px",
            fontWeight: "500",
            color: "#49454F"
          }}
        >
          Sorry, this page does not exist
        </Typography>
        <Button
          onClick={() => {
            navigate("/");
          }}
        >
          Go Back
        </Button>
      </Box>
    </Box>
  );
};

export default NotFound;
