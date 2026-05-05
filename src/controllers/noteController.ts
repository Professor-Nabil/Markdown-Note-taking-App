import type { Request, Response } from 'express';
import { saveNoteToFile } from '../services/noteService.js';

export const saveNote = async (req: Request, res: Response) => {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: 'Content is required' });
  }
  try {
    const id = await saveNoteToFile(content);
    res.status(201).json({ message: 'Note saved successfully', id });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save note' });
  }
};
