import { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import ProjectsAdmin from "./ProjectsAdmin";
import SkillsAdmin from "./SkillsAdmin";
import ExpertiseAdmin from "./ExpertiseAdmin";
import ExperienceAdmin from "./ExperienceAdmin";
import ProfileAdmin from "./ProfileAdmin";
import MessagesAdmin from "./MessagesAdmin";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

const Dashboard = () => {
  const [value, setValue] = useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={value} 
          onChange={handleChange} 
          textColor="primary" 
          indicatorColor="primary"
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{
            '& .MuiTabs-scrollButtons': {
              color: '#38bdf8',
            }
          }}
        >
          <Tab label="Projects" sx={{ color: "#aaa", "&.Mui-selected": { color: "#38bdf8" } }} />
          <Tab label="Skills" sx={{ color: "#aaa", "&.Mui-selected": { color: "#38bdf8" } }} />
          <Tab label="Experience" sx={{ color: "#aaa", "&.Mui-selected": { color: "#38bdf8" } }} />
          <Tab label="Profile" sx={{ color: "#aaa", "&.Mui-selected": { color: "#38bdf8" } }} />
          <Tab label="Messages" sx={{ color: "#aaa", "&.Mui-selected": { color: "#38bdf8" } }} />
          <Tab label="Expertise" sx={{ color: "#aaa", "&.Mui-selected": { color: "#38bdf8" } }} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <ProjectsAdmin />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <SkillsAdmin />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <ExperienceAdmin />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <ProfileAdmin />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <MessagesAdmin />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={5}>
        <ExpertiseAdmin />
      </CustomTabPanel>
    </Box>
  );
};

export default Dashboard;
