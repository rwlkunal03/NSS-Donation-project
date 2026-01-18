import { Router } from 'express';
import * as DonationController from '../controllers/donation.controller';
import { authenticateToken, requireAdmin } from '../middlewares/auth.middleware';

const router = Router();

// User Routes
router.post('/initiate', authenticateToken, DonationController.initiate);
router.get('/my-history', authenticateToken, DonationController.myHistory);

// Admin Routes
router.get('/all', authenticateToken, requireAdmin, DonationController.adminList);
router.get('/stats', authenticateToken, requireAdmin, DonationController.adminStats);

// Mock Webhook (Publicly accessible for demo simulation)
router.post('/webhook', DonationController.mockWebhook);

export default router;
