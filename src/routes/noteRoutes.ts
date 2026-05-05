import { Router } from 'express';
import { saveNote } from '../controllers/noteController.js';

const router = Router();

router.post('/', saveNote);

export default router;
