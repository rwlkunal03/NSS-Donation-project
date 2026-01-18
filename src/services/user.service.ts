import prisma from '../utils/prisma';

export const getAllUsers = async () => {
    return await prisma.user.findMany({
        include: { profile: true },
        where: { role: 'USER' }
    });
};

export const getUserProfile = async (userId: string) => {
    return await prisma.user.findUnique({
        where: { id: userId },
        include: { profile: true }
    });
};
