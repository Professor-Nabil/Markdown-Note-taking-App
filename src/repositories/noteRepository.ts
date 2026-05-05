import { readFile, readdir, writeFile } from 'fs/promises';
import { join } from 'path';

const STORAGE_DIR = join(process.cwd(), 'data');

export const saveFile = async (id: string, content: string): Promise<void> => {
  const filePath = join(STORAGE_DIR, `${id}.md`);
  await writeFile(filePath, content, 'utf-8');
};

export const listFiles = async (): Promise<string[]> => {
  const files = await readdir(STORAGE_DIR);
  return files.filter(file => file.endsWith('.md'));
};

export const getFileById = async (id: string): Promise<string> => {
  const filePath = join(STORAGE_DIR, `${id}.md`);
  return await readFile(filePath, 'utf-8');
};
