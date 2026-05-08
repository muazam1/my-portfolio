import { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { Box, Button, TextField, Typography, Paper, Grid, IconButton, CircularProgress } from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon, GetApp as ImportIcon } from "@mui/icons-material";
import { skillsData } from "../../constants";

const SkillsAdmin = () => {
  const [skills, setSkills] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [bgColor, setBgColor] = useState("rgba(255, 255, 255, 0.1)");
  const [imageUrl, setImageUrl] = useState("");
  const [category, setCategory] = useState("");
  const [categoryOrder, setCategoryOrder] = useState<number | string>(0);
  const [order, setOrder] = useState<number | string>(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "skills"), (snapshot) => {
      const skillsData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const getOrder = (o: any) => (o === undefined || o === null || o === "" || o === 0) ? 9999 : Number(o);
      skillsData.sort((a: any, b: any) => getOrder(a.order) - getOrder(b.order));
      setSkills(skillsData);
    });
    return () => unsub();
  }, []);

  const cancelEdit = () => {
    setEditingId(null);
    setName("");
    setBgColor("rgba(255, 255, 255, 0.1)");
    setImageUrl("");
    setCategory("");
    setCategoryOrder(0);
    setOrder(0);
  };

  const startEdit = (skill: any) => {
    setEditingId(skill.id);
    setName(skill.name);
    setBgColor(skill.bgColor || "rgba(255, 255, 255, 0.1)");
    setImageUrl(skill.icon || "");
    setCategory(skill.category || "");
    setCategoryOrder(skill.categoryOrder || 0);
    setOrder(skill.order || 0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddOrUpdateSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !imageUrl) return alert("Name and Icon URL are required!");

    setLoading(true);
    try {
      const skillData = {
        name,
        bgColor,
        icon: imageUrl,
        category,
        categoryOrder: Number(categoryOrder) || 0,
        order: Number(order) || 0,
        updatedAt: new Date()
      };

      if (editingId) {
        await updateDoc(doc(db, "skills", editingId), skillData);
      } else {
        await addDoc(collection(db, "skills"), { ...skillData, createdAt: new Date() });
      }

      cancelEdit();
    } catch (error) {
      console.error("Error saving skill: ", error);
      alert("Failed to save skill");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this skill?")) {
      await deleteDoc(doc(db, "skills", id));
    }
  };

  const handleImportExisting = async () => {
    if (!skillsData) return;
    setLoading(true);
    try {
      await Promise.all(skillsData.map((skill: any, index: number) => 
        addDoc(collection(db, "skills"), {
          name: skill.name,
          bgColor: skill.bgColor,
          icon: skill.icon,
          category: skill.category || "General",
          categoryOrder: skill.categoryOrder || 0,
          order: skill.order || index,
          createdAt: new Date()
        })
      ));
    } catch (error) {
      console.error("Error importing: ", error);
      alert("Failed to import skills");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 0 } }}>
      <Typography variant="h5" gutterBottom>{editingId ? "Edit Skill" : "Add New Skill"}</Typography>
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4, bgcolor: "rgba(255,255,255,0.05)", color: "#fff" }}>
        <form onSubmit={handleAddOrUpdateSkill}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Skill Name" value={name} onChange={(e) => setName(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Background Color (rgba)" value={bgColor} onChange={(e) => setBgColor(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth label="Category" value={category} onChange={(e) => setCategory(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth type="number" label="Cat. Order" value={categoryOrder} onChange={(e) => setCategoryOrder(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth type="number" label="Skill Order" value={order} onChange={(e) => setOrder(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth label="Skill Icon URL (e.g. from PostImages or Imgur)" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
              <Button type="submit" variant="contained" color="primary" disabled={loading} fullWidth={true}>
                {loading ? <CircularProgress size={24} /> : (editingId ? "Save Changes" : "Save Skill")}
              </Button>
              {editingId && (
                <Button variant="outlined" color="error" onClick={cancelEdit} disabled={loading} fullWidth={true}>
                  Cancel
                </Button>
              )}
            </Grid>
          </Grid>
        </form>
      </Paper>

      <Box sx={{ 
        display: "flex", 
        flexDirection: { xs: "column", sm: "row" }, 
        justifyContent: "space-between", 
        alignItems: { xs: "flex-start", sm: "center" }, 
        gap: 2,
        mb: 2 
      }}>
        <Typography variant="h5">Existing Skills</Typography>
        {skills.length === 0 && (
          <Button variant="outlined" color="secondary" startIcon={<ImportIcon />} onClick={handleImportExisting} disabled={loading} fullWidth={true}>
            Import from Static Data
          </Button>
        )}
      </Box>

      <Grid container spacing={2}>
        {skills.map((skill) => (
          <Grid item xs={6} sm={4} md={3} key={skill.id}>
            <Paper sx={{ p: 2, bgcolor: "rgba(255,255,255,0.05)", color: "#fff", position: "relative", textAlign: "center" }}>
              <IconButton onClick={() => startEdit(skill)} sx={{ position: "absolute", top: 0, right: 30, color: "#38bdf8" }} size="small">
                <EditIcon fontSize="small" />
              </IconButton>
              <IconButton onClick={() => handleDelete(skill.id)} sx={{ position: "absolute", top: 0, right: 0, color: "#ef4444" }} size="small">
                <DeleteIcon fontSize="small" />
              </IconButton>
              <Box sx={{ width: 60, height: 60, borderRadius: "50%", backgroundColor: skill.bgColor, display: "flex", justifyContent: "center", alignItems: "center", margin: "0 auto", mb: 1 }}>
                <img src={skill.icon} alt={skill.name} style={{ width: "50%", height: "50%" }} />
              </Box>
              <Typography variant="body1">{skill.name}</Typography>
              {skill.category && <Typography variant="caption" color="#aaa" display="block">{skill.category}</Typography>}
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default SkillsAdmin;
