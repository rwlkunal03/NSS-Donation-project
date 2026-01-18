"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardStats = exports.getAllDonations = exports.getUserDonations = exports.updateDonationStatus = exports.createDonation = void 0;
const prisma_1 = __importDefault(require("../utils/prisma"));
const createDonation = (userId, amount, currency) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.default.donation.create({
        data: {
            userId,
            amount,
            currency,
            status: 'PENDING',
        }
    });
});
exports.createDonation = createDonation;
// Simulate Webhook/Callback from Payment Gateway
const updateDonationStatus = (donationId, status, rawResponse) => __awaiter(void 0, void 0, void 0, function* () {
    const donation = yield prisma_1.default.donation.findUnique({ where: { id: donationId } });
    if (!donation)
        throw new Error('Donation not found');
    // Log the attempt
    yield prisma_1.default.paymentLog.create({
        data: {
            donationId,
            rawResponse: JSON.stringify(rawResponse),
        }
    });
    return yield prisma_1.default.donation.update({
        where: { id: donationId },
        data: {
            status,
            gatewayTxnId: status === 'SUCCESS' ? `txn_${Date.now()}` : undefined // Mock Txn ID
        }
    });
});
exports.updateDonationStatus = updateDonationStatus;
const getUserDonations = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.default.donation.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
    });
});
exports.getUserDonations = getUserDonations;
const getAllDonations = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield prisma_1.default.donation.findMany({
        include: { user: { include: { profile: true } } },
        orderBy: { createdAt: 'desc' }
    });
});
exports.getAllDonations = getAllDonations;
const getDashboardStats = () => __awaiter(void 0, void 0, void 0, function* () {
    const totalDonations = yield prisma_1.default.donation.aggregate({
        _sum: { amount: true },
        where: { status: 'SUCCESS' }
    });
    const totalUsers = yield prisma_1.default.user.count({
        where: { role: 'USER' }
    });
    return {
        totalFundsRaised: totalDonations._sum.amount || 0,
        totalUsers
    };
});
exports.getDashboardStats = getDashboardStats;
