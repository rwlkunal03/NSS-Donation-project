import { Router } from 'express';
import { authenticateToken, requireAdmin } from '../middlewares/auth.middleware';
import * as UserController from '../controllers/user.controller';

const router = Router();

router.get('/profile', authenticateToken, UserController.getProfile);

// Admin only
router.get('/all', authenticateToken, requireAdmin, UserController.listUsers);
router.get('/export-csv', authenticateToken, requireAdmin, UserController.exportUsersCsv);

export default router;
