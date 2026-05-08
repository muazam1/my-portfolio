import { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { Box, Button, TextField, Typography, Paper, Grid, IconButton, CircularProgress } from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon, GetApp as ImportIcon } from "@mui/icons-material";
import enTranslation from "../../locales/en/translation.json";

const ProjectsAdmin = () => {
  const thirdSection = enTranslation.translation.thirdSection;
  const [projects, setProjects] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [link, setLink] = useState("");
  const [github, setGithub] = useState("");
  const [tags, setTags] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [order, setOrder] = useState<number | string>(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "projects"), (snapshot) => {
      const projData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const getOrder = (o: any) => (o === undefined || o === null || o === "" || o === 0) ? 9999 : Number(o);
      projData.sort((a: any, b: any) => getOrder(a.order) - getOrder(b.order));
      setProjects(projData);
    });
    return () => unsub();
  }, []);

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setLink("");
    setGithub("");
    setTags("");
    setImageUrl("");
    setOrder(0);
  };

  const startEdit = (proj: any) => {
    setEditingId(proj.id);
    setTitle(proj.title);
    setDescription(proj.description);
    setLink(proj.link || "");
    setGithub(proj.github || "");
    setTags(proj.tags?.join(", ") || "");
    setImageUrl(proj.image || "");
    setOrder(proj.order || 0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddOrUpdateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !imageUrl) return alert("Title, Description, and Image URL are required!");

    setLoading(true);
    try {
      const projectData = {
        title,
        description,
        link,
        github,
        tags: tags.split(",").map(t => t.trim()),
        image: imageUrl,
        order: Number(order) || 0,
        updatedAt: new Date()
      };

      if (editingId) {
        await updateDoc(doc(db, "projects", editingId), projectData);
      } else {
        await addDoc(collection(db, "projects"), { ...projectData, createdAt: new Date() });
      }

      cancelEdit();
    } catch (error) {
      console.error("Error saving project: ", error);
      alert("Failed to save project");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      await deleteDoc(doc(db, "projects", id));
    }
  };

  const handleImportExisting = async () => {
    if (!thirdSection) return;
    setLoading(true);
    try {
      await Promise.all(thirdSection.map((proj: any, index: number) => 
        addDoc(collection(db, "projects"), {
          title: proj.title,
          description: proj.description,
          link: proj.link || "",
          github: proj.github || "",
          tags: proj.tags || [],
          image: proj.image,
          order: index,
          createdAt: new Date()
        })
      ));
    } catch (error) {
      console.error("Error importing: ", error);
      alert("Failed to import projects");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 0 } }}>
      <Typography variant="h5" gutterBottom>{editingId ? "Edit Project" : "Add New Project"}</Typography>
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4, bgcolor: "rgba(255,255,255,0.05)", color: "#fff" }}>
        <form onSubmit={handleAddOrUpdateProject}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Title" value={title} onChange={(e) => setTitle(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Tags (comma separated)" value={tags} onChange={(e) => setTags(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={3} label="Description" value={description} onChange={(e) => setDescription(e.target.value)} sx={{ textarea: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="Live Link (optional)" value={link} onChange={(e) => setLink(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField fullWidth label="GitHub Link (optional)" value={github} onChange={(e) => setGithub(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} />
            </Grid>
            <Grid item xs={12} sm={9}>
              <TextField fullWidth label="Image URL (e.g. from PostImages or Imgur)" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField fullWidth type="number" label="Order" value={order} onChange={(e) => setOrder(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
              <Button type="submit" variant="contained" color="primary" disabled={loading} fullWidth={true}>
                {loading ? <CircularProgress size={24} /> : (editingId ? "Save Changes" : "Save Project")}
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
        <Typography variant="h5">Existing Projects</Typography>
        {projects.length === 0 && (
          <Button variant="outlined" color="secondary" startIcon={<ImportIcon />} onClick={handleImportExisting} disabled={loading} fullWidth={true}>
            Import from Static Data
          </Button>
        )}
      </Box>
      
      <Grid container spacing={2}>
        {projects.map((proj) => (
          <Grid item xs={12} sm={6} md={4} key={proj.id}>
            <Paper sx={{ p: 2, bgcolor: "rgba(255,255,255,0.05)", color: "#fff", position: "relative" }}>
              <IconButton onClick={() => startEdit(proj)} sx={{ position: "absolute", top: 8, right: 40, color: "#38bdf8" }}>
                <EditIcon />
              </IconButton>
              <IconButton onClick={() => handleDelete(proj.id)} sx={{ position: "absolute", top: 8, right: 8, color: "#ef4444" }}>
                <DeleteIcon />
              </IconButton>
              <img src={proj.image} alt={proj.title} style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 8 }} />
              <Typography variant="h6" sx={{ mt: 1 }}>{proj.title}</Typography>
              <Typography variant="body2" color="#aaa">{proj.description}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProjectsAdmin;
