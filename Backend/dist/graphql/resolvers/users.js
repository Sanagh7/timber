"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userResolvers = void 0;
const apollo_server_express_1 = require("apollo-server-express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
exports.userResolvers = {
    Query: {
        users: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { first, after, search, roleId, status, dealerId } = args;
            const take = Math.min(first || 20, 100);
            const skip = after ? 1 : 0;
            const where = {};
            if (search) {
                where.OR = [
                    { fullName: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                ];
            }
            if (roleId)
                where.roleId = roleId;
            if (status)
                where.status = status;
            if (dealerId)
                where.dealerId = dealerId;
            const users = await context.prisma.user.findMany({
                where,
                take,
                skip: after ? skip : 0,
                cursor: after ? { userId: parseInt(after) } : undefined,
                orderBy: { createdAt: 'desc' },
                include: {
                    role: true,
                    dealer: true,
                    createdLeads: { take: 5 },
                    assignedLeads: { take: 5 },
                },
            });
            const totalCount = await context.prisma.user.count({ where });
            const hasNextPage = users.length === take;
            return {
                edges: users.map(user => ({
                    node: user,
                    cursor: user.userId.toString(),
                })),
                pageInfo: {
                    hasNextPage,
                    hasPreviousPage: !!after,
                    startCursor: users.length > 0 ? users[0].userId.toString() : null,
                    endCursor: users.length > 0 ? users[users.length - 1].userId.toString() : null,
                },
                totalCount,
            };
        },
        user: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const user = await context.prisma.user.findUnique({
                where: { userId: parseInt(args.id) },
                include: {
                    role: true,
                    dealer: true,
                    createdLeads: true,
                    assignedLeads: true,
                    followups: true,
                    leadLogs: true,
                },
            });
            if (!user) {
                throw new apollo_server_express_1.UserInputError('User not found');
            }
            return user;
        },
        allUsers: async (_, __, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            // Get users excluding admins and current user
            const users = await context.prisma.user.findMany({
                where: {
                    AND: [
                        { userId: { not: context.user.userId } },
                        { role: { roleId: { not: 1 } } }, // Exclude admin role
                    ],
                },
                include: {
                    role: true,
                    dealer: true,
                },
                orderBy: { fullName: 'asc' },
            });
            return users;
        },
    },
    Mutation: {
        createUser: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { input } = args;
            const { fullName, email, contact, password, roleId, dealerId, gender, country, status } = input;
            // Check if email already exists
            const existingEmail = await context.prisma.user.findUnique({
                where: { email },
            });
            if (existingEmail) {
                throw new apollo_server_express_1.UserInputError('Email already exists');
            }
            // Check if contact already exists
            const existingContact = await context.prisma.user.findFirst({
                where: { contact: BigInt(contact) },
            });
            if (existingContact) {
                throw new apollo_server_express_1.UserInputError('Contact already exists');
            }
            // Verify role exists
            const role = await context.prisma.role.findUnique({
                where: { roleId },
            });
            if (!role) {
                throw new apollo_server_express_1.UserInputError('Role not found');
            }
            // Verify dealer exists if provided
            if (dealerId) {
                const dealer = await context.prisma.dealer.findUnique({
                    where: { dealerId },
                });
                if (!dealer) {
                    throw new apollo_server_express_1.UserInputError('Dealer not found');
                }
            }
            // Hash password
            const hashedPassword = await bcryptjs_1.default.hash(password, 12);
            const user = await context.prisma.user.create({
                data: {
                    fullName,
                    email,
                    contact: BigInt(contact),
                    password: hashedPassword,
                    roleId,
                    dealerId,
                    gender,
                    country,
                    status,
                },
                include: {
                    role: true,
                    dealer: true,
                },
            });
            return user;
        },
        updateUser: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { id, input } = args;
            const userId = parseInt(id);
            // Check if user exists
            const existingUser = await context.prisma.user.findUnique({
                where: { userId },
            });
            if (!existingUser) {
                throw new apollo_server_express_1.UserInputError('User not found');
            }
            const updateData = {};
            if (input.fullName)
                updateData.fullName = input.fullName;
            if (input.email) {
                // Check if email already exists for another user
                const emailExists = await context.prisma.user.findFirst({
                    where: {
                        AND: [
                            { email: input.email },
                            { userId: { not: userId } },
                        ],
                    },
                });
                if (emailExists) {
                    throw new apollo_server_express_1.UserInputError('Email already exists');
                }
                updateData.email = input.email;
            }
            if (input.contact) {
                // Check if contact already exists for another user
                const contactExists = await context.prisma.user.findFirst({
                    where: {
                        AND: [
                            { contact: BigInt(input.contact) },
                            { userId: { not: userId } },
                        ],
                    },
                });
                if (contactExists) {
                    throw new apollo_server_express_1.UserInputError('Contact already exists');
                }
                updateData.contact = BigInt(input.contact);
            }
            if (input.password) {
                updateData.password = await bcryptjs_1.default.hash(input.password, 12);
            }
            if (input.roleId) {
                const role = await context.prisma.role.findUnique({
                    where: { roleId: input.roleId },
                });
                if (!role) {
                    throw new apollo_server_express_1.UserInputError('Role not found');
                }
                updateData.roleId = input.roleId;
            }
            if (input.dealerId) {
                const dealer = await context.prisma.dealer.findUnique({
                    where: { dealerId: input.dealerId },
                });
                if (!dealer) {
                    throw new apollo_server_express_1.UserInputError('Dealer not found');
                }
                updateData.dealerId = input.dealerId;
            }
            if (input.gender)
                updateData.gender = input.gender;
            if (input.country)
                updateData.country = input.country;
            if (input.status)
                updateData.status = input.status;
            const user = await context.prisma.user.update({
                where: { userId },
                data: updateData,
                include: {
                    role: true,
                    dealer: true,
                },
            });
            return user;
        },
        deleteUser: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const userId = parseInt(args.id);
            // Check if user exists
            const existingUser = await context.prisma.user.findUnique({
                where: { userId },
            });
            if (!existingUser) {
                throw new apollo_server_express_1.UserInputError('User not found');
            }
            // Check if user has associated leads or other data
            const userWithData = await context.prisma.user.findUnique({
                where: { userId },
                include: {
                    createdLeads: true,
                    assignedLeads: true,
                    followups: true,
                    leadLogs: true,
                },
            });
            if (userWithData?.createdLeads.length || userWithData?.assignedLeads.length) {
                throw new apollo_server_express_1.UserInputError('Cannot delete user with associated leads');
            }
            await context.prisma.user.delete({
                where: { userId },
            });
            return true;
        },
    },
};
//# sourceMappingURL=users.js.map