import { useState, useEffect } from "react";
import { db } from "../../firebase";
import { collection, onSnapshot, deleteDoc, doc, query, orderBy } from "firebase/firestore";
import { Box, Typography, Paper, IconButton, CircularProgress, Stack, Divider, Chip } from "@mui/material";
import { Delete as DeleteIcon, Email as EmailIcon, Person as PersonIcon, AccessTime as TimeIcon } from "@mui/icons-material";

const MessagesAdmin = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        await deleteDoc(doc(db, "messages", id));
      } catch (error) {
        console.error("Error deleting message: ", error);
        alert("Failed to delete message");
      }
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 1, sm: 0 } }}>
      <Typography variant="h5" gutterBottom>Client Messages</Typography>
      
      {messages.length === 0 ? (
        <Paper sx={{ p: 5, textAlign: "center", bgcolor: "rgba(255,255,255,0.05)", color: "#aaa" }}>
          <Typography>No messages yet. They will appear here when clients contact you.</Typography>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {messages.map((msg) => (
            <Paper 
              key={msg.id} 
              sx={{ 
                p: { xs: 2, sm: 3 }, 
                bgcolor: "rgba(255,255,255,0.05)", 
                color: "#fff", 
                position: "relative",
                borderLeft: "4px solid #38bdf8",
                transition: "transform 0.2s",
                "&:hover": { transform: "translateX(5px)", bgcolor: "rgba(255,255,255,0.08)" }
              }}
            >
              <IconButton 
                onClick={() => handleDelete(msg.id)} 
                sx={{ position: "absolute", top: 10, right: 10, color: "#ef4444" }}
              >
                <DeleteIcon />
              </IconButton>

              <Box sx={{ mb: 2, display: "flex", flexWrap: "wrap", gap: 2 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <PersonIcon fontSize="small" sx={{ color: "#38bdf8" }} />
                  <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>{msg.name}</Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <EmailIcon fontSize="small" sx={{ color: "#38bdf8" }} />
                  <Typography variant="body2" sx={{ color: "#aaa" }}>{msg.email}</Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <TimeIcon fontSize="small" sx={{ color: "#aaa" }} />
                  <Typography variant="caption" sx={{ color: "#888" }}>
                    {msg.createdAt?.toDate ? msg.createdAt.toDate().toLocaleString() : "Recently"}
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ mb: 2, borderColor: "rgba(255,255,255,0.1)" }} />

              <Typography variant="body1" sx={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
                {msg.message}
              </Typography>
              
              <Box sx={{ mt: 2 }}>
                <Chip label="New Message" size="small" sx={{ bgcolor: "#38bdf8", color: "#000", fontWeight: "bold" }} />
              </Box>
            </Paper>
          ))}
        </Stack>
      )}
    </Box>
  );
};

export default MessagesAdmin;
