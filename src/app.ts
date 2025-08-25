import express from "express";
import { json } from "express";
import authRoutes from "./app/auth/routes";
import notesRoutes from "./app/notes/routes";

const app = express();
app.use(json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
