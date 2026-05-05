import { Router } from 'express';
import { saveNote, getNotes } from '../controllers/noteController.js';

const router = Router();

router.post('/', saveNote);
router.get('/', getNotes);

export default router;
