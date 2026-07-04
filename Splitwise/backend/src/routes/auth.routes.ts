import { Router } from 'express';
import { register, login, listUsers } from '../controllers/auth.controller';
import { validateRequest } from '../middleware/validation.middleware';
import { RegisterSchema, LoginSchema } from '../validators/schemas';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.post('/register', validateRequest(RegisterSchema), register);
router.post('/login', validateRequest(LoginSchema), login);
router.get('/users', authenticate as any, listUsers);

export default router;
