"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.divisionResolvers = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.divisionResolvers = {
    Query: {
        divisions: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { first, after, search } = args;
            const take = Math.min(first || 20, 100);
            const skip = after ? 1 : 0;
            const where = {};
            if (search) {
                where.name = { contains: search, mode: 'insensitive' };
            }
            const divisions = await context.prisma.division.findMany({
                where,
                take,
                skip: after ? skip : 0,
                cursor: after ? { divisionId: parseInt(after) } : undefined,
                orderBy: { name: 'asc' },
                include: {
                    subdivisions: {
                        orderBy: { name: 'asc' }
                    },
                    leads: {
                        take: 5,
                        orderBy: { createdAt: 'desc' }
                    },
                    _count: {
                        select: {
                            subdivisions: true,
                            leads: true,
                        }
                    }
                },
            });
            const totalCount = await context.prisma.division.count({ where });
            const hasNextPage = divisions.length === take;
            return {
                edges: divisions.map(division => ({
                    node: division,
                    cursor: division.divisionId.toString(),
                })),
                pageInfo: {
                    hasNextPage,
                    hasPreviousPage: !!after,
                    startCursor: divisions.length > 0 ? divisions[0].divisionId.toString() : null,
                    endCursor: divisions.length > 0 ? divisions[divisions.length - 1].divisionId.toString() : null,
                },
                totalCount,
            };
        },
        division: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const division = await context.prisma.division.findUnique({
                where: { divisionId: parseInt(args.id) },
                include: {
                    subdivisions: {
                        orderBy: { name: 'asc' },
                        include: {
                            leads: {
                                take: 5,
                                orderBy: { createdAt: 'desc' }
                            },
                            _count: {
                                select: { leads: true }
                            }
                        }
                    },
                    leads: {
                        orderBy: { createdAt: 'desc' },
                        include: {
                            assignedTo: true,
                            createdBy: true,
                            branch: true,
                            subdivision: true,
                        }
                    },
                    _count: {
                        select: {
                            subdivisions: true,
                            leads: true,
                        }
                    }
                },
            });
            if (!division) {
                throw new apollo_server_express_1.UserInputError('Division not found');
            }
            return division;
        },
        allDivisions: async (_, __, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const divisions = await context.prisma.division.findMany({
                orderBy: { name: 'asc' },
                include: {
                    subdivisions: {
                        orderBy: { name: 'asc' }
                    },
                    _count: {
                        select: {
                            subdivisions: true,
                            leads: true,
                        }
                    }
                },
            });
            return divisions;
        },
    },
    Mutation: {
        createDivision: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { input } = args;
            const { name } = input;
            // Validate required fields
            if (!name || name.trim() === '') {
                throw new apollo_server_express_1.UserInputError('Division name is required');
            }
            // Check if division name already exists
            const existingDivision = await context.prisma.division.findFirst({
                where: { name: { equals: name.trim(), mode: 'insensitive' } },
            });
            if (existingDivision) {
                throw new apollo_server_express_1.UserInputError('Division name already exists');
            }
            const division = await context.prisma.division.create({
                data: {
                    name: name.trim(),
                },
                include: {
                    subdivisions: true,
                    _count: {
                        select: {
                            subdivisions: true,
                            leads: true,
                        }
                    }
                },
            });
            return division;
        },
        updateDivision: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { id, input } = args;
            const divisionId = parseInt(id);
            // Check if division exists
            const existingDivision = await context.prisma.division.findUnique({
                where: { divisionId },
            });
            if (!existingDivision) {
                throw new apollo_server_express_1.UserInputError('Division not found');
            }
            const updateData = {};
            if (input.name) {
                const trimmedName = input.name.trim();
                if (trimmedName === '') {
                    throw new apollo_server_express_1.UserInputError('Division name cannot be empty');
                }
                // Check if new name already exists for another division
                const nameExists = await context.prisma.division.findFirst({
                    where: {
                        AND: [
                            { name: { equals: trimmedName, mode: 'insensitive' } },
                            { divisionId: { not: divisionId } },
                        ],
                    },
                });
                if (nameExists) {
                    throw new apollo_server_express_1.UserInputError('Division name already exists');
                }
                updateData.name = trimmedName;
            }
            const division = await context.prisma.division.update({
                where: { divisionId },
                data: updateData,
                include: {
                    subdivisions: {
                        orderBy: { name: 'asc' }
                    },
                    _count: {
                        select: {
                            subdivisions: true,
                            leads: true,
                        }
                    }
                },
            });
            return division;
        },
        deleteDivision: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const divisionId = parseInt(args.id);
            // Check if division exists
            const existingDivision = await context.prisma.division.findUnique({
                where: { divisionId },
                include: {
                    subdivisions: true,
                    leads: true,
                },
            });
            if (!existingDivision) {
                throw new apollo_server_express_1.UserInputError('Division not found');
            }
            // Check if division has associated subdivisions or leads
            if (existingDivision.subdivisions.length > 0) {
                throw new apollo_server_express_1.UserInputError('Cannot delete division with associated subdivisions');
            }
            if (existingDivision.leads.length > 0) {
                throw new apollo_server_express_1.UserInputError('Cannot delete division with associated leads');
            }
            await context.prisma.division.delete({
                where: { divisionId },
            });
            return true;
        },
        bulkCreateDivisions: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { inputs } = args;
            if (!inputs || inputs.length === 0) {
                throw new apollo_server_express_1.UserInputError('At least one division input is required');
            }
            // Validate all inputs
            const names = inputs.map((input) => input.name?.trim()).filter(Boolean);
            if (names.length !== inputs.length) {
                throw new apollo_server_express_1.UserInputError('All division names are required');
            }
            // Check for duplicate names in input
            const duplicateNames = names.filter((name, index) => names.indexOf(name.toLowerCase()) !== index);
            if (duplicateNames.length > 0) {
                throw new apollo_server_express_1.UserInputError(`Duplicate names in input: ${duplicateNames.join(', ')}`);
            }
            // Check if any names already exist
            const existingDivisions = await context.prisma.division.findMany({
                where: {
                    name: {
                        in: names,
                        mode: 'insensitive'
                    }
                }
            });
            if (existingDivisions.length > 0) {
                const existingNames = existingDivisions.map(d => d.name);
                throw new apollo_server_express_1.UserInputError(`Division names already exist: ${existingNames.join(', ')}`);
            }
            // Create all divisions
            const divisions = await Promise.all(names.map((name) => context.prisma.division.create({
                data: { name },
                include: {
                    subdivisions: true,
                    _count: {
                        select: {
                            subdivisions: true,
                            leads: true,
                        }
                    }
                },
            })));
            return divisions;
        },
    },
};
//# sourceMappingURL=divisions.js.map