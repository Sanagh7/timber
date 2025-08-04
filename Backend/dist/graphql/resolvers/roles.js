"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleResolvers = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.roleResolvers = {
    Query: {
        roles: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { first, after, search } = args;
            const take = Math.min(first || 20, 100);
            const skip = after ? 1 : 0;
            const where = {};
            if (search) {
                where.roleName = { contains: search, mode: 'insensitive' };
            }
            const roles = await context.prisma.role.findMany({
                where,
                take,
                skip: after ? skip : 0,
                cursor: after ? { roleId: parseInt(after) } : undefined,
                orderBy: { roleName: 'asc' },
                include: {
                    users: {
                        take: 5,
                        orderBy: { fullName: 'asc' },
                        include: {
                            dealer: true,
                        }
                    },
                    _count: {
                        select: { users: true }
                    }
                },
            });
            const totalCount = await context.prisma.role.count({ where });
            const hasNextPage = roles.length === take;
            return {
                edges: roles.map(role => ({
                    node: role,
                    cursor: role.roleId.toString(),
                })),
                pageInfo: {
                    hasNextPage,
                    hasPreviousPage: !!after,
                    startCursor: roles.length > 0 ? roles[0].roleId.toString() : null,
                    endCursor: roles.length > 0 ? roles[roles.length - 1].roleId.toString() : null,
                },
                totalCount,
            };
        },
        role: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const role = await context.prisma.role.findUnique({
                where: { roleId: parseInt(args.id) },
                include: {
                    users: {
                        orderBy: { fullName: 'asc' },
                        include: {
                            dealer: true,
                        }
                    },
                    _count: {
                        select: { users: true }
                    }
                },
            });
            if (!role) {
                throw new apollo_server_express_1.UserInputError('Role not found');
            }
            return role;
        },
        allRoles: async (_, __, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const roles = await context.prisma.role.findMany({
                orderBy: { roleName: 'asc' },
                include: {
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return roles;
        },
        availableRoles: async (_, __, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            // Get current user's role to determine which roles they can assign
            const currentUser = await context.prisma.user.findUnique({
                where: { userId: context.user.userId },
                include: { role: true }
            });
            if (!currentUser) {
                throw new apollo_server_express_1.AuthenticationError('User not found');
            }
            // If admin (roleId = 1), can see all roles except admin
            // If not admin, can only see roles with higher roleId than their own
            const where = {};
            if (currentUser.role.roleId === 1) {
                // Admin can assign all roles except admin
                where.roleId = { not: 1 };
            }
            else {
                // Non-admin can only assign roles with higher roleId (lower hierarchy)
                where.roleId = { gt: currentUser.role.roleId };
            }
            const roles = await context.prisma.role.findMany({
                where,
                orderBy: { roleName: 'asc' },
                include: {
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return roles;
        },
    },
    Mutation: {
        createRole: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { input } = args;
            const { roleName } = input;
            // Validate required fields
            if (!roleName || roleName.trim() === '') {
                throw new apollo_server_express_1.UserInputError('Role name is required');
            }
            // Check if role name already exists
            const existingRole = await context.prisma.role.findFirst({
                where: { roleName: { equals: roleName.trim(), mode: 'insensitive' } },
            });
            if (existingRole) {
                throw new apollo_server_express_1.UserInputError('Role name already exists');
            }
            const role = await context.prisma.role.create({
                data: {
                    roleName: roleName.trim(),
                },
                include: {
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return role;
        },
        updateRole: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { id, input } = args;
            const roleId = parseInt(id);
            // Check if role exists
            const existingRole = await context.prisma.role.findUnique({
                where: { roleId },
            });
            if (!existingRole) {
                throw new apollo_server_express_1.UserInputError('Role not found');
            }
            // Prevent updating admin role (roleId = 1)
            if (roleId === 1) {
                throw new apollo_server_express_1.UserInputError('Cannot update admin role');
            }
            const updateData = {};
            if (input.roleName) {
                const trimmedName = input.roleName.trim();
                if (trimmedName === '') {
                    throw new apollo_server_express_1.UserInputError('Role name cannot be empty');
                }
                // Check if new name already exists for another role
                const nameExists = await context.prisma.role.findFirst({
                    where: {
                        AND: [
                            { roleName: { equals: trimmedName, mode: 'insensitive' } },
                            { roleId: { not: roleId } },
                        ],
                    },
                });
                if (nameExists) {
                    throw new apollo_server_express_1.UserInputError('Role name already exists');
                }
                updateData.roleName = trimmedName;
            }
            const role = await context.prisma.role.update({
                where: { roleId },
                data: updateData,
                include: {
                    _count: {
                        select: { users: true }
                    }
                },
            });
            return role;
        },
        deleteRole: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const roleId = parseInt(args.id);
            // Check if role exists
            const existingRole = await context.prisma.role.findUnique({
                where: { roleId },
                include: {
                    users: true,
                },
            });
            if (!existingRole) {
                throw new apollo_server_express_1.UserInputError('Role not found');
            }
            // Prevent deleting admin role (roleId = 1)
            if (roleId === 1) {
                throw new apollo_server_express_1.UserInputError('Cannot delete admin role');
            }
            // Check if role has associated users
            if (existingRole.users.length > 0) {
                throw new apollo_server_express_1.UserInputError('Cannot delete role with associated users');
            }
            await context.prisma.role.delete({
                where: { roleId },
            });
            return true;
        },
        bulkCreateRoles: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { inputs } = args;
            if (!inputs || inputs.length === 0) {
                throw new apollo_server_express_1.UserInputError('At least one role input is required');
            }
            // Validate all inputs
            const roleNames = inputs.map((input) => input.roleName?.trim()).filter(Boolean);
            if (roleNames.length !== inputs.length) {
                throw new apollo_server_express_1.UserInputError('All role names are required');
            }
            // Check for duplicate names in input
            const duplicateNames = roleNames.filter((name, index) => roleNames.findIndex((n) => n.toLowerCase() === name.toLowerCase()) !== index);
            if (duplicateNames.length > 0) {
                const uniqueDuplicates = [...new Set(duplicateNames)];
                throw new apollo_server_express_1.UserInputError(`Duplicate names in input: ${uniqueDuplicates.join(', ')}`);
            }
            // Check if any names already exist
            const existingRoles = await context.prisma.role.findMany({
                where: {
                    roleName: {
                        in: roleNames,
                        mode: 'insensitive'
                    }
                }
            });
            if (existingRoles.length > 0) {
                const existingNames = existingRoles.map(r => r.roleName);
                throw new apollo_server_express_1.UserInputError(`Role names already exist: ${existingNames.join(', ')}`);
            }
            // Create all roles
            const roles = await Promise.all(roleNames.map((roleName) => context.prisma.role.create({
                data: { roleName },
                include: {
                    _count: {
                        select: { users: true }
                    }
                },
            })));
            return roles;
        },
        assignRoleToUser: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { userId, roleId } = args;
            const userIdInt = parseInt(userId);
            const roleIdInt = parseInt(roleId);
            // Verify user exists
            const user = await context.prisma.user.findUnique({
                where: { userId: userIdInt },
                include: { role: true }
            });
            if (!user) {
                throw new apollo_server_express_1.UserInputError('User not found');
            }
            // Verify role exists
            const role = await context.prisma.role.findUnique({
                where: { roleId: roleIdInt },
            });
            if (!role) {
                throw new apollo_server_express_1.UserInputError('Role not found');
            }
            // Check permission to assign this role
            const currentUser = await context.prisma.user.findUnique({
                where: { userId: context.user.userId },
                include: { role: true }
            });
            if (!currentUser) {
                throw new apollo_server_express_1.AuthenticationError('Current user not found');
            }
            // Admin can assign any role except admin, others can only assign roles with higher roleId
            if (currentUser.role.roleId !== 1) {
                if (roleIdInt <= currentUser.role.roleId) {
                    throw new apollo_server_express_1.UserInputError('Not authorized to assign this role');
                }
            }
            else if (roleIdInt === 1) {
                throw new apollo_server_express_1.UserInputError('Cannot assign admin role');
            }
            // Update user's role
            const updatedUser = await context.prisma.user.update({
                where: { userId: userIdInt },
                data: { roleId: roleIdInt },
                include: {
                    role: true,
                    dealer: true,
                },
            });
            return updatedUser;
        },
    },
};
//# sourceMappingURL=roles.js.map