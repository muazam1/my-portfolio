import { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { Box, Button, TextField, Typography, Paper, Grid, IconButton, CircularProgress, FormControlLabel, Checkbox } from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon, GetApp as ImportIcon } from "@mui/icons-material";
import enTranslation from "../../locales/en/translation.json";

const ExperienceAdmin = () => {
  const experiencesStatic = enTranslation.translation.experiences;
  const [experiences, setExperiences] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [isCurrent, setIsCurrent] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "experiences"), (snapshot) => {
      // Sort by start date roughly
      const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      docs.sort((a: any, b: any) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
      setExperiences(docs);
    });
    return () => unsub();
  }, []);

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setCompany("");
    setDescription("");
    setStartDate("");
    setEndDate("");
    setIsCurrent(false);
  };

  const startEdit = (exp: any) => {
    setEditingId(exp.id);
    setTitle(exp.title);
    setCompany(exp.company);
    setDescription(exp.description);
    setStartDate(exp.startDate ? new Date(exp.startDate).toISOString().split('T')[0] : "");
    setEndDate(exp.endDate ? new Date(exp.endDate).toISOString().split('T')[0] : "");
    setIsCurrent(exp.isCurrent || false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddOrUpdateExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !company || !description || !startDate) return alert("Title, Company, Description, and Start Date are required!");

    setLoading(true);
    try {
      const expData = {
        title,
        company,
        description,
        startDate: new Date(startDate).toISOString(),
        endDate: isCurrent ? null : (endDate ? new Date(endDate).toISOString() : null),
        isCurrent,
        updatedAt: new Date()
      };

      if (editingId) {
        await updateDoc(doc(db, "experiences", editingId), expData);
      } else {
        await addDoc(collection(db, "experiences"), { ...expData, createdAt: new Date() });
      }

      cancelEdit();
    } catch (error) {
      console.error("Error saving experience: ", error);
      alert("Failed to save experience");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this experience?")) {
      await deleteDoc(doc(db, "experiences", id));
    }
  };

  const handleImportExisting = async () => {
    if (!experiencesStatic) return;
    setLoading(true);
    try {
      await Promise.all(experiencesStatic.map((exp: any) => 
        addDoc(collection(db, "experiences"), {
          title: exp.title,
          company: exp.company,
          description: exp.description,
          startDate: exp.startDate,
          endDate: exp.endDate,
          isCurrent: exp.isCurrent,
          createdAt: new Date()
        })
      ));
    } catch (error) {
      console.error("Error importing: ", error);
      alert("Failed to import experiences");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 0 } }}>
      <Typography variant="h5" gutterBottom>{editingId ? "Edit Experience" : "Add New Experience"}</Typography>
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4, bgcolor: "rgba(255,255,255,0.05)", color: "#fff" }}>
        <form onSubmit={handleAddOrUpdateExperience}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Role/Title" value={title} onChange={(e) => setTitle(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Company" value={company} onChange={(e) => setCompany(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={4} label="Description (use • for bullets)" value={description} onChange={(e) => setDescription(e.target.value)} sx={{ textarea: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth type="date" label="Start Date" value={startDate} onChange={(e) => setStartDate(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} InputLabelProps={{ shrink: true }} required />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField fullWidth type="date" label="End Date" value={endDate} onChange={(e) => setEndDate(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} InputLabelProps={{ shrink: true }} disabled={isCurrent} />
            </Grid>
            <Grid item xs={12} sm={4} sx={{ display: "flex", alignItems: "center" }}>
              <FormControlLabel 
                control={<Checkbox checked={isCurrent} onChange={(e) => setIsCurrent(e.target.checked)} sx={{ color: "#aaa", '&.Mui-checked': { color: "#38bdf8" } }} />} 
                label="Currently Working Here" 
              />
            </Grid>
            <Grid item xs={12} sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
              <Button type="submit" variant="contained" color="primary" disabled={loading} fullWidth={true}>
                {loading ? <CircularProgress size={24} /> : (editingId ? "Save Changes" : "Save Experience")}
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
        <Typography variant="h5">Existing Experiences</Typography>
        {experiences.length === 0 && experiencesStatic?.length > 0 && (
          <Button variant="outlined" color="secondary" startIcon={<ImportIcon />} onClick={handleImportExisting} disabled={loading} fullWidth={true}>
            Import from Static Data
          </Button>
        )}
      </Box>

      <Grid container spacing={2}>
        {experiences.map((exp) => (
          <Grid item xs={12} key={exp.id}>
            <Paper sx={{ p: 3, bgcolor: "rgba(255,255,255,0.05)", color: "#fff", position: "relative" }}>
              <IconButton onClick={() => startEdit(exp)} sx={{ position: "absolute", top: 8, right: 40, color: "#38bdf8" }}>
                <EditIcon />
              </IconButton>
              <IconButton onClick={() => handleDelete(exp.id)} sx={{ position: "absolute", top: 8, right: 8, color: "#ef4444" }}>
                <DeleteIcon />
              </IconButton>
              <Typography variant="h6" color="primary.main" sx={{ mb: 0.5 }}>{exp.title}</Typography>
              <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 1 }}>{exp.company}</Typography>
              <Typography variant="body2" color="#aaa" sx={{ mb: 2 }}>
                {exp.startDate ? new Date(exp.startDate).getFullYear() : ""} - {exp.isCurrent ? "Present" : (exp.endDate ? new Date(exp.endDate).getFullYear() : "")}
              </Typography>
              <Typography variant="body1" sx={{ whiteSpace: "pre-line" }}>{exp.description}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ExperienceAdmin;
