"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authResolvers = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const apollo_server_express_1 = require("apollo-server-express");
exports.authResolvers = {
    Query: {
        me: async (parent, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('You must be logged in to access this resource');
            }
            return context.prisma.user.findUnique({
                where: { userId: context.user.userId },
                include: {
                    role: true,
                    dealer: true,
                },
            });
        },
    },
    Mutation: {
        login: async (parent, { email, password }, context) => {
            const user = await context.prisma.user.findFirst({
                where: {
                    email: email,
                    status: 'ACTIVE',
                },
                include: {
                    role: true,
                    dealer: true,
                },
            });
            if (!user) {
                throw new apollo_server_express_1.AuthenticationError('Invalid email or password');
            }
            const isValidPassword = await bcryptjs_1.default.compare(password, user.password);
            if (!isValidPassword) {
                throw new apollo_server_express_1.AuthenticationError('Invalid email or password');
            }
            const token = jsonwebtoken_1.default.sign({
                userId: user.userId,
                email: user.email,
                roleId: user.roleId
            }, process.env.JWT_SECRET, { expiresIn: '24h' });
            return {
                token,
                user,
            };
        },
        register: async (parent, { input }, context) => {
            // Check if user already exists
            const existingUser = await context.prisma.user.findFirst({
                where: {
                    OR: [
                        { email: input.email },
                        { contact: input.contact },
                    ],
                },
            });
            if (existingUser) {
                throw new Error('User with this email or contact already exists');
            }
            // Hash password
            const hashedPassword = await bcryptjs_1.default.hash(input.password, 12);
            // Create user
            const user = await context.prisma.user.create({
                data: {
                    ...input,
                    password: hashedPassword,
                },
                include: {
                    role: true,
                    dealer: true,
                },
            });
            // Generate token
            const token = jsonwebtoken_1.default.sign({
                userId: user.userId,
                email: user.email,
                roleId: user.roleId
            }, process.env.JWT_SECRET, { expiresIn: '24h' });
            return {
                token,
                user,
            };
        },
    },
};
//# sourceMappingURL=auth.js.map