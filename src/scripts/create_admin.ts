import prisma from '../utils/prisma';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const createAdmin = async () => {
    const email = 'adminrwl@gmail.com';
    const password = '@adminR2003';
    const SALT_ROUNDS = 10;

    console.log(`Creating admin user: ${email}`);

    try {
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        const user = await prisma.user.upsert({
            where: { email },
            update: {
                password: hashedPassword,
                role: 'ADMIN',
            },
            create: {
                email,
                password: hashedPassword,
                role: 'ADMIN',
                profile: {
                    create: {
                        firstName: 'Admin',
                        lastName: 'User',
                    }
                }
            }
        });

        console.log(`Admin user ${user.email} created/updated successfully.`);
        console.log(`Role: ${user.role}`);
        console.log(`ID: ${user.id}`);
    } catch (error) {
        console.error('Error creating admin user:', error);
    } finally {
        await prisma.$disconnect();
    }
};

createAdmin();
