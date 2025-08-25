import { Router } from "express";
import { createNote, getNotes, updateNote, deleteNote, getNoteDetail } from "./controller";
import { authenticateJWT } from "../../middleware/auth";

const router = Router();
router.use(authenticateJWT);

router.post("/", createNote);
router.get("/", getNotes);
router.get("/:id", getNoteDetail);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;
