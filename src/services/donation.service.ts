import prisma from '../utils/prisma';
import { DonationStatus } from '@prisma/client';

export const createDonation = async (userId: string | undefined, amount: number, currency: string) => {
    return await prisma.donation.create({
        data: {
            userId,
            amount,
            currency,
            status: 'PENDING',
        }
    });
};

// Simulate Webhook/Callback from Payment Gateway
export const updateDonationStatus = async (donationId: string, status: DonationStatus, rawResponse: any) => {
    const donation = await prisma.donation.findUnique({ where: { id: donationId } });
    if (!donation) throw new Error('Donation not found');

    // Log the attempt
    await prisma.paymentLog.create({
        data: {
            donationId,
            rawResponse: JSON.stringify(rawResponse),
        }
    });

    return await prisma.donation.update({
        where: { id: donationId },
        data: {
            status,
            gatewayTxnId: status === 'SUCCESS' ? `txn_${Date.now()}` : undefined // Mock Txn ID
        }
    });
};

export const getUserDonations = async (userId: string) => {
    return await prisma.donation.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' }
    });
};

export const getAllDonations = async () => {
    return await prisma.donation.findMany({
        include: { user: { include: { profile: true } } },
        orderBy: { createdAt: 'desc' }
    });
};

export const getDashboardStats = async () => {
    const totalDonations = await prisma.donation.aggregate({
        _sum: { amount: true },
        where: { status: 'SUCCESS' }
    });

    const totalUsers = await prisma.user.count({
        where: { role: 'USER' }
    });

    return {
        totalFundsRaised: totalDonations._sum.amount || 0,
        totalUsers
    };
};
