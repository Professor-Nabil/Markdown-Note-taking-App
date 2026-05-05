import type { Request, Response } from 'express';
import { createNote, getAllNotes } from '../services/noteService.js';

export const saveNote = async (req: Request, res: Response) => {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: 'Content is required' });
  }
  try {
    const id = await createNote(content);
    res.status(201).json({ message: 'Note saved successfully', id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save note' });
  }
};

export const getNotes = async (_req: Request, res: Response) => {
  try {
    const notes = await getAllNotes();
    res.json({ notes });
  } catch (error) {
    res.status(500).json({ error: 'Failed to list notes' });
  }
};
