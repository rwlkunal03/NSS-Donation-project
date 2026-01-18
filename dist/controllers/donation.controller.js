"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminStats = exports.adminList = exports.myHistory = exports.mockWebhook = exports.initiate = void 0;
const zod_1 = require("zod");
const DonationService = __importStar(require("../services/donation.service"));
const initiateSchema = zod_1.z.object({
    amount: zod_1.z.number().positive(),
    currency: zod_1.z.string().default('USD')
});
const webhookSchema = zod_1.z.object({
    donationId: zod_1.z.string(),
    status: zod_1.z.enum(['SUCCESS', 'FAILED', 'PENDING'])
});
const initiate = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const { amount, currency } = initiateSchema.parse(req.body);
        // User might be undefined if we allow public donations, but req.user is populated by middleware if logged in
        const donation = yield DonationService.createDonation((_a = req.user) === null || _a === void 0 ? void 0 : _a.userId, amount, currency);
        res.status(201).json(donation);
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError)
            res.status(400).json({ error: error.errors });
        else
            res.status(500).json({ error: error.message });
    }
});
exports.initiate = initiate;
// Mock Webhook for demo purposes - in prod this comes from Stripe/Razorpay
const mockWebhook = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { donationId, status } = webhookSchema.parse(req.body);
        const updated = yield DonationService.updateDonationStatus(donationId, status, req.body);
        res.json(updated);
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError)
            res.status(400).json({ error: error.errors });
        else
            res.status(500).json({ error: error.message });
    }
});
exports.mockWebhook = mockWebhook;
const myHistory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    if (!req.user)
        return res.status(401).json({ error: 'Unauthorized' });
    try {
        const history = yield DonationService.getUserDonations(req.user.userId);
        res.json(history);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.myHistory = myHistory;
const adminList = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const list = yield DonationService.getAllDonations();
        res.json(list);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.adminList = adminList;
const adminStats = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const stats = yield DonationService.getDashboardStats();
        res.json(stats);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
exports.adminStats = adminStats;
