import type { Request, Response } from 'express';
import { createNote, getAllNotes, getNoteById } from '../services/noteService.js';
import { renderMarkdown } from '../services/renderService.js';
import { checkGrammar as checkGrammarService } from '../services/grammarService.js';

export const saveNote = async (req: Request, res: Response) => {
  let content = req.body.content;
  
  if (!content && req.file) {
    content = req.file.buffer.toString('utf-8');
  }

  if (!content) {
    return res.status(400).json({ error: 'Content or file is required' });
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

export const renderNote = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id !== 'string') {
        return res.status(400).json({ error: 'Invalid ID' });
    }
    const content = await getNoteById(id);
    const html = renderMarkdown(content);
    res.send(html);
  } catch (error) {
    res.status(404).json({ error: 'Note not found' });
  }
};

export const checkGrammar = async (req: Request, res: Response) => {
  const { content } = req.body;
  if (!content) {
    return res.status(400).json({ error: 'Content is required' });
  }
  const suggestions = checkGrammarService(content);
  res.json({ suggestions });
};
