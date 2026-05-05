import { writeFile } from 'fs/promises';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_DIR = join(process.cwd(), 'data');

export const saveNoteToFile = async (content: string): Promise<string> => {
  const id = uuidv4();
  const filePath = join(STORAGE_DIR, `${id}.md`);
  await writeFile(filePath, content, 'utf-8');
  return id;
};
