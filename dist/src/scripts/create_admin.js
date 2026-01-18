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
const prisma_1 = __importDefault(require("../utils/prisma"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const createAdmin = () => __awaiter(void 0, void 0, void 0, function* () {
    const email = 'adminrwl@gmail.com';
    const password = '@adminR2003';
    const SALT_ROUNDS = 10;
    console.log(`Creating admin user: ${email}`);
    try {
        const hashedPassword = yield bcryptjs_1.default.hash(password, SALT_ROUNDS);
        const user = yield prisma_1.default.user.upsert({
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
    }
    catch (error) {
        console.error('Error creating admin user:', error);
    }
    finally {
        yield prisma_1.default.$disconnect();
    }
});
createAdmin();
