import { Request, Response } from "express";
import { prisma } from "../../prisma";

export const createNote = async (req: Request, res: Response) => {
  const { title, content } = req.body;
  const userId = (req as any).userId;

  const note = await prisma.note.create({
    data: { title, content, userId }
  });

  res.json(note);
};

export const getNotes = async (req: Request, res: Response) => {
  const userId = (req as any).userId;
  const notes = await prisma.note.findMany({ where: { userId } });
  res.json(notes);
};

export const getNoteDetail = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;
    const { id } = req.params;

    const note = await prisma.note.findFirst({
      where: {
        id: Number(id),
        userId: userId,
      },
    });

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: "Error fetching note detail", error });
  }
};


export const updateNote = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, content } = req.body;

  const note = await prisma.note.update({
    where: { id: Number(id) },
    data: { title, content }
  });

  res.json(note);
};

export const deleteNote = async (req: Request, res: Response) => {
  const { id } = req.params;
  await prisma.note.delete({ where: { id: Number(id) } });
  res.json({ message: "Note deleted" });
};
