import { Router } from 'express';
import multer from 'multer';
import { saveNote, getNotes, renderNote, checkGrammar } from '../controllers/noteController.js';

const upload = multer({ storage: multer.memoryStorage() });
const router = Router();

router.post('/', upload.single('file'), saveNote);
router.get('/', getNotes);
router.get('/:id/render', renderNote);
router.post('/check-grammar', checkGrammar);

export default router;
