import { Router } from 'express';
import { saveNote, getNotes, renderNote, checkGrammar } from '../controllers/noteController.js';

const router = Router();

router.post('/', saveNote);
router.get('/', getNotes);
router.get('/:id/render', renderNote);
router.post('/check-grammar', checkGrammar);

export default router;
