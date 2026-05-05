import writeGood from 'write-good';

export const checkGrammar = (content: string) => {
  return writeGood(content);
};
