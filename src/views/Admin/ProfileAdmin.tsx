import { useState, useEffect } from "react";
import { db } from "../../firebase";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { Box, Button, TextField, Typography, Paper, Grid, CircularProgress } from "@mui/material";
import enTranslation from "../../locales/en/translation.json";

const ProfileAdmin = () => {
  const staticData = enTranslation.translation.firstSection;
  
  const [profileData, setProfileData] = useState({
    greeting: "",
    name: "",
    titleOne: "",
    titleTwo: "",
    description: "I'm a passionate developer dedicated to building modern digital solutions.",
    profileImage: "",
    gmail: "",
    linkedin: "",
    whatsApp: ""
  });
  const [loading, setLoading] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "profile", "main"), (docSnap) => {
      if (docSnap.exists() && Object.keys(docSnap.data()).length > 0) {
        const data = docSnap.data();
        setProfileData({
          greeting: data.greeting || "",
          name: data.name || "",
          titleOne: data.titleOne || "",
          titleTwo: data.titleTwo || "",
          description: data.description || "",
          profileImage: data.profileImage || "",
          gmail: data.gmail || "",
          linkedin: data.linkedin || "",
          whatsApp: data.whatsApp || ""
        });
      } else {
        // Pre-fill with static data if Firestore is empty
        setProfileData({
          greeting: staticData?.greeting || "",
          name: staticData?.profileName || "",
          titleOne: staticData?.titleOne || "",
          titleTwo: staticData?.titleTwo || "",
          description: "I specialize in building responsive web applications, mobile apps, and integrating AI features to deliver modern digital solutions.",
          profileImage: "",
          gmail: staticData?.gmail || "",
          linkedin: staticData?.linkedin || "",
          whatsApp: staticData?.whatsApp || ""
        });
      }
      setFetching(false);
    });
    return () => unsub();
  }, [staticData]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await setDoc(doc(db, "profile", "main"), {
        ...profileData,
        updatedAt: new Date()
      });
      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile: ", error);
      alert("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (window.confirm("Are you sure you want to reset to default? This will delete your custom profile settings and go back to the original site data.")) {
      setResetting(true);
      try {
        await setDoc(doc(db, "profile", "main"), {});
        setProfileData({
          greeting: "",
          name: "",
          titleOne: "",
          titleTwo: "",
          description: "",
          profileImage: "",
          gmail: "",
          linkedin: "",
          whatsApp: ""
        });
        alert("Profile reset to defaults!");
      } catch (error) {
        console.error("Error resetting profile: ", error);
        alert("Failed to reset profile");
      } finally {
        setResetting(false);
      }
    }
  };

  if (fetching) return <CircularProgress />;

  return (
    <Box sx={{ p: { xs: 1, sm: 0 } }}>
      <Typography variant="h5" gutterBottom>Edit Profile & Hero Section</Typography>
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4, bgcolor: "rgba(255,255,255,0.05)", color: "#fff" }}>
        <form onSubmit={handleSave}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="Greeting (e.g. Hello, I am)" 
                value={profileData.greeting} 
                onChange={(e) => setProfileData({ ...profileData, greeting: e.target.value })} 
                sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} 
                required 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="Your Name" 
                value={profileData.name} 
                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })} 
                sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} 
                required 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="First Title (e.g. AI Engineer)" 
                value={profileData.titleOne} 
                onChange={(e) => setProfileData({ ...profileData, titleOne: e.target.value })} 
                sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} 
                required 
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField 
                fullWidth label="Second Title (e.g. Full Stack Developer)" 
                value={profileData.titleTwo} 
                onChange={(e) => setProfileData({ ...profileData, titleTwo: e.target.value })} 
                sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} 
                required 
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField 
                fullWidth label="Gmail Address" 
                value={profileData.gmail} 
                onChange={(e) => setProfileData({ ...profileData, gmail: e.target.value })} 
                sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} 
                required 
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField 
                fullWidth label="LinkedIn URL" 
                value={profileData.linkedin} 
                onChange={(e) => setProfileData({ ...profileData, linkedin: e.target.value })} 
                sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} 
                required 
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField 
                fullWidth label="WhatsApp Number" 
                value={profileData.whatsApp} 
                onChange={(e) => setProfileData({ ...profileData, whatsApp: e.target.value })} 
                sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} 
                required 
              />
            </Grid>
            <Grid item xs={12}>
              <TextField 
                fullWidth multiline rows={4} label="Hero Description" 
                value={profileData.description} 
                onChange={(e) => setProfileData({ ...profileData, description: e.target.value })} 
                sx={{ textarea: { color: "#fff" }, label: { color: "#aaa" } }} 
                required 
              />
            </Grid>
            <Grid item xs={12}>
              <TextField 
                fullWidth label="Profile Image URL (Cloudinary link)" 
                value={profileData.profileImage} 
                onChange={(e) => setProfileData({ ...profileData, profileImage: e.target.value })} 
                sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} 
                required 
              />
              {profileData.profileImage && (
                <Box sx={{ mt: 2, textAlign: "center" }}>
                  <Typography variant="caption" display="block" gutterBottom sx={{ color: "#aaa" }}>Current Image Preview:</Typography>
                  <img src={profileData.profileImage} alt="Preview" style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover", border: "2px solid #38bdf8" }} />
                </Box>
              )}
            </Grid>
            <Grid item xs={12} sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
              <Button type="submit" variant="contained" color="primary" disabled={loading || resetting} sx={{ flex: 2 }}>
                {loading ? <CircularProgress size={24} /> : "Save Profile Changes"}
              </Button>
              <Button variant="outlined" color="error" onClick={handleReset} disabled={loading || resetting} sx={{ flex: 1 }}>
                {resetting ? <CircularProgress size={24} /> : "Reset to Default"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default ProfileAdmin;
