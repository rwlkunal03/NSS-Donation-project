import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.middleware';
import * as UserService from '../services/user.service';

export const getProfile = async (req: AuthRequest, res: Response) => {
    if (!req.user) return res.sendStatus(401);
    try {
        const user = await UserService.getUserProfile(req.user.userId);
        if (!user) return res.sendStatus(404);
        const { password, ...rest } = user;
        res.json(rest);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const listUsers = async (req: AuthRequest, res: Response) => {
    try {
        const users = await UserService.getAllUsers();
        const sanitized = users.map(u => {
            const { password, ...rest } = u;
            return rest;
        });
        res.json(sanitized);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const exportUsersCsv = async (req: AuthRequest, res: Response) => {
    try {
        const users = await UserService.getAllUsers();
        const header = 'ID,Email,FirstName,LastName,Phone,Address,CreatedAt\n';
        const rows = users.map(u => {
            return `${u.id},${u.email},${u.profile?.firstName || ''},${u.profile?.lastName || ''},${u.profile?.phone || ''},"${u.profile?.address || ''}",${u.createdAt.toISOString()}`;
        }).join('\n');

        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', 'attachment; filename="users.csv"');
        res.send(header + rows);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
