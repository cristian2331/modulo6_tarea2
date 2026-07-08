import { Router } from 'express';
import { requireAuth } from '../middlewares/auth.js';
import * as AlumnoController from '../controllers/alumno.controller.js';

const router = Router();

router.get('/', requireAuth, AlumnoController.getAll);
router.get('/:id', requireAuth, AlumnoController.getById);
router.post('/', requireAuth, AlumnoController.create);
router.patch('/:id', requireAuth, AlumnoController.update);
router.delete('/:id', requireAuth, AlumnoController.remove);

export default router;