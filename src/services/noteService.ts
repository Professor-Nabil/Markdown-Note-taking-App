import { v4 as uuidv4 } from 'uuid';
import { saveFile, listFiles, getFileById } from '../repositories/noteRepository.js';

export const createNote = async (content: string): Promise<string> => {
  const id = uuidv4();
  await saveFile(id, content);
  return id;
};

export const getAllNotes = async (): Promise<string[]> => {
  return await listFiles();
};

export const getNoteById = async (id: string): Promise<string> => {
  return await getFileById(id);
};
