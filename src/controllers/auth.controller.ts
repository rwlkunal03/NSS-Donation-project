import { Request, Response } from 'express';
import { z } from 'zod';
import * as AuthService from '../services/auth.service';

const registerSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
    role: z.enum(['USER', 'ADMIN']).optional()
});

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string()
});

export const register = async (req: Request, res: Response) => {
    try {
        const data = registerSchema.parse(req.body);
        // Explicitly cast role string to Role enum or undefined
        const role = data.role as 'USER' | 'ADMIN' | undefined;
        const user = await AuthService.registerUser(data.email, data.password, role, data.firstName, data.lastName);
        res.status(201).json(user);
    } catch (error: any) {
        console.error("Register Error:", error);
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: (error as any).errors });
        } else {
            res.status(400).json({ error: error.message });
        }
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const data = loginSchema.parse(req.body);
        const result = await AuthService.loginUser(data.email, data.password);
        res.json(result);
    } catch (error: any) {
        if (error instanceof z.ZodError) {
            res.status(400).json({ error: (error as any).errors });
        } else {
            res.status(401).json({ error: error.message });
        }
    }
};
