import { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { Box, Button, TextField, Typography, Paper, Grid, IconButton, CircularProgress } from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon, GetApp as ImportIcon } from "@mui/icons-material";
import enTranslation from "../../locales/en/translation.json";

const ExpertiseAdmin = () => {
  const secondSection = enTranslation.translation.secondSection;
  const [expertise, setExpertise] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [order, setOrder] = useState<number | string>(0);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "expertise"), (snapshot) => {
      const expData = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      const getOrder = (o: any) => (o === undefined || o === null || o === "" || o === 0) ? 9999 : Number(o);
      expData.sort((a: any, b: any) => getOrder(a.order) - getOrder(b.order));
      setExpertise(expData);
    });
    return () => unsub();
  }, []);

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setDescription("");
    setImageUrl("");
    setOrder(0);
  };

  const startEdit = (exp: any) => {
    setEditingId(exp.id);
    setTitle(exp.title);
    setDescription(exp.description);
    setImageUrl(exp.image || "");
    setOrder(exp.order || 0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAddOrUpdateExpertise = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !imageUrl) return alert("Title, Description, and Image URL are required!");

    setLoading(true);
    try {
      const expData = {
        title,
        description,
        image: imageUrl,
        order: Number(order) || 0,
        updatedAt: new Date()
      };

      if (editingId) {
        await updateDoc(doc(db, "expertise", editingId), expData);
      } else {
        await addDoc(collection(db, "expertise"), { ...expData, createdAt: new Date() });
      }

      cancelEdit();
    } catch (error) {
      console.error("Error saving expertise: ", error);
      alert("Failed to save expertise");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this expertise?")) {
      await deleteDoc(doc(db, "expertise", id));
    }
  };

  const handleImportExisting = async () => {
    if (!secondSection) return;
    setLoading(true);
    try {
      await Promise.all(secondSection.map((exp: any, index: number) => 
        addDoc(collection(db, "expertise"), {
          title: exp.title,
          description: exp.description,
          image: exp.image,
          order: index,
          createdAt: new Date()
        })
      ));
    } catch (error) {
      console.error("Error importing: ", error);
      alert("Failed to import expertise");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: { xs: 1, sm: 0 } }}>
      <Typography variant="h5" gutterBottom>{editingId ? "Edit Expertise" : "Add New Expertise"}</Typography>
      <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4, bgcolor: "rgba(255,255,255,0.05)", color: "#fff" }}>
        <form onSubmit={handleAddOrUpdateExpertise}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField fullWidth label="Title" value={title} onChange={(e) => setTitle(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12}>
              <TextField fullWidth multiline rows={3} label="Description" value={description} onChange={(e) => setDescription(e.target.value)} sx={{ textarea: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={9}>
              <TextField fullWidth label="Image URL (e.g. from PostImages or Imgur)" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sm={3}>
              <TextField fullWidth type="number" label="Order" value={order} onChange={(e) => setOrder(e.target.value)} sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }} required />
            </Grid>
            <Grid item xs={12} sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
              <Button type="submit" variant="contained" color="primary" disabled={loading} fullWidth={true}>
                {loading ? <CircularProgress size={24} /> : (editingId ? "Save Changes" : "Save Expertise")}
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
        <Typography variant="h5">Existing Expertise</Typography>
        {expertise.length === 0 && (
          <Button variant="outlined" color="secondary" startIcon={<ImportIcon />} onClick={handleImportExisting} disabled={loading} fullWidth={true}>
            Import from Static Data
          </Button>
        )}
      </Box>

      <Grid container spacing={2}>
        {expertise.map((exp) => (
          <Grid item xs={12} sm={6} md={4} key={exp.id}>
            <Paper sx={{ p: 2, bgcolor: "rgba(255,255,255,0.05)", color: "#fff", position: "relative" }}>
              <IconButton onClick={() => startEdit(exp)} sx={{ position: "absolute", top: 8, right: 40, color: "#38bdf8" }}>
                <EditIcon />
              </IconButton>
              <IconButton onClick={() => handleDelete(exp.id)} sx={{ position: "absolute", top: 8, right: 8, color: "#ef4444" }}>
                <DeleteIcon />
              </IconButton>
              <img src={exp.image} alt={exp.title} style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 8 }} />
              <Typography variant="h6" sx={{ mt: 1 }}>{exp.title}</Typography>
              <Typography variant="body2" color="#aaa">{exp.description}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ExpertiseAdmin;
