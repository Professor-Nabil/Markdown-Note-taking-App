import { Router } from 'express';
import { saveNote, getNotes, renderNote } from '../controllers/noteController.js';

const router = Router();

router.post('/', saveNote);
router.get('/', getNotes);
router.get('/:id/render', renderNote);

export default router;
