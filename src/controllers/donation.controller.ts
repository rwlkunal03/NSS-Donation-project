import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import { z } from 'zod';
import * as DonationService from '../services/donation.service';

const initiateSchema = z.object({
    amount: z.number().positive(),
    currency: z.string().default('USD')
});

const webhookSchema = z.object({
    donationId: z.string(),
    status: z.enum(['SUCCESS', 'FAILED', 'PENDING'])
});

export const initiate = async (req: AuthRequest, res: Response) => {
    try {
        const { amount, currency } = initiateSchema.parse(req.body);
        // User might be undefined if we allow public donations, but req.user is populated by middleware if logged in
        const donation = await DonationService.createDonation(req.user?.userId, amount, currency);
        res.status(201).json(donation);
    } catch (error: any) {
        if (error instanceof z.ZodError) res.status(400).json({ error: (error as any).errors });
        else res.status(500).json({ error: error.message });
    }
};

// Mock Webhook for demo purposes - in prod this comes from Stripe/Razorpay
export const mockWebhook = async (req: AuthRequest, res: Response) => {
    try {
        const { donationId, status } = webhookSchema.parse(req.body);
        const updated = await DonationService.updateDonationStatus(donationId, status, req.body);
        res.json(updated);
    } catch (error: any) {
        if (error instanceof z.ZodError) res.status(400).json({ error: (error as any).errors });
        else res.status(500).json({ error: error.message });
    }
};

export const myHistory = async (req: AuthRequest, res: Response) => {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    try {
        const history = await DonationService.getUserDonations(req.user.userId);
        res.json(history);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const adminList = async (req: AuthRequest, res: Response) => {
    try {
        const list = await DonationService.getAllDonations();
        res.json(list);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const adminStats = async (req: AuthRequest, res: Response) => {
    try {
        const stats = await DonationService.getDashboardStats();
        res.json(stats);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
