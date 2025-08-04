"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.subdivisionResolvers = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.subdivisionResolvers = {
    Query: {
        subdivisions: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { first, after, search, divisionId } = args;
            const take = Math.min(first || 20, 100);
            const skip = after ? 1 : 0;
            const where = {};
            if (search) {
                where.name = { contains: search, mode: 'insensitive' };
            }
            if (divisionId) {
                where.divisionId = parseInt(divisionId);
            }
            const subdivisions = await context.prisma.subdivision.findMany({
                where,
                take,
                skip: after ? skip : 0,
                cursor: after ? { subdivisionId: parseInt(after) } : undefined,
                orderBy: { name: 'asc' },
                include: {
                    division: true,
                    leads: {
                        take: 5,
                        orderBy: { createdAt: 'desc' },
                        include: {
                            assignedTo: true,
                            createdBy: true,
                        }
                    },
                    _count: {
                        select: { leads: true }
                    }
                },
            });
            const totalCount = await context.prisma.subdivision.count({ where });
            const hasNextPage = subdivisions.length === take;
            return {
                edges: subdivisions.map(subdivision => ({
                    node: subdivision,
                    cursor: subdivision.subdivisionId.toString(),
                })),
                pageInfo: {
                    hasNextPage,
                    hasPreviousPage: !!after,
                    startCursor: subdivisions.length > 0 ? subdivisions[0].subdivisionId.toString() : null,
                    endCursor: subdivisions.length > 0 ? subdivisions[subdivisions.length - 1].subdivisionId.toString() : null,
                },
                totalCount,
            };
        },
        subdivision: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const subdivision = await context.prisma.subdivision.findUnique({
                where: { subdivisionId: parseInt(args.id) },
                include: {
                    division: true,
                    leads: {
                        orderBy: { createdAt: 'desc' },
                        include: {
                            assignedTo: true,
                            createdBy: true,
                            branch: true,
                            division: true,
                        }
                    },
                    _count: {
                        select: { leads: true }
                    }
                },
            });
            if (!subdivision) {
                throw new apollo_server_express_1.UserInputError('Subdivision not found');
            }
            return subdivision;
        },
        allSubdivisions: async (_, __, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const subdivisions = await context.prisma.subdivision.findMany({
                orderBy: { name: 'asc' },
                include: {
                    division: true,
                    _count: {
                        select: { leads: true }
                    }
                },
            });
            return subdivisions;
        },
        subdivisionsByDivision: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const divisionId = parseInt(args.divisionId);
            // Verify division exists
            const division = await context.prisma.division.findUnique({
                where: { divisionId },
            });
            if (!division) {
                throw new apollo_server_express_1.UserInputError('Division not found');
            }
            const subdivisions = await context.prisma.subdivision.findMany({
                where: { divisionId },
                orderBy: { name: 'asc' },
                include: {
                    division: true,
                    leads: {
                        take: 5,
                        orderBy: { createdAt: 'desc' }
                    },
                    _count: {
                        select: { leads: true }
                    }
                },
            });
            return subdivisions;
        },
    },
    Mutation: {
        createSubdivision: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { input } = args;
            const { name, divisionId } = input;
            // Validate required fields
            if (!name || name.trim() === '') {
                throw new apollo_server_express_1.UserInputError('Subdivision name is required');
            }
            if (!divisionId) {
                throw new apollo_server_express_1.UserInputError('Division ID is required');
            }
            // Verify division exists
            const division = await context.prisma.division.findUnique({
                where: { divisionId },
            });
            if (!division) {
                throw new apollo_server_express_1.UserInputError('Division not found');
            }
            // Check if subdivision name already exists within the same division
            const existingSubdivision = await context.prisma.subdivision.findFirst({
                where: {
                    AND: [
                        { name: { equals: name.trim(), mode: 'insensitive' } },
                        { divisionId }
                    ]
                },
            });
            if (existingSubdivision) {
                throw new apollo_server_express_1.UserInputError('Subdivision name already exists in this division');
            }
            const subdivision = await context.prisma.subdivision.create({
                data: {
                    name: name.trim(),
                    divisionId,
                },
                include: {
                    division: true,
                    _count: {
                        select: { leads: true }
                    }
                },
            });
            return subdivision;
        },
        updateSubdivision: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { id, input } = args;
            const subdivisionId = parseInt(id);
            // Check if subdivision exists
            const existingSubdivision = await context.prisma.subdivision.findUnique({
                where: { subdivisionId },
                include: { division: true }
            });
            if (!existingSubdivision) {
                throw new apollo_server_express_1.UserInputError('Subdivision not found');
            }
            const updateData = {};
            if (input.name) {
                const trimmedName = input.name.trim();
                if (trimmedName === '') {
                    throw new apollo_server_express_1.UserInputError('Subdivision name cannot be empty');
                }
                // Check if new name already exists within the same division for another subdivision
                const nameExists = await context.prisma.subdivision.findFirst({
                    where: {
                        AND: [
                            { name: { equals: trimmedName, mode: 'insensitive' } },
                            { divisionId: existingSubdivision.divisionId },
                            { subdivisionId: { not: subdivisionId } },
                        ],
                    },
                });
                if (nameExists) {
                    throw new apollo_server_express_1.UserInputError('Subdivision name already exists in this division');
                }
                updateData.name = trimmedName;
            }
            if (input.divisionId && input.divisionId !== existingSubdivision.divisionId) {
                // Verify new division exists
                const division = await context.prisma.division.findUnique({
                    where: { divisionId: input.divisionId },
                });
                if (!division) {
                    throw new apollo_server_express_1.UserInputError('Division not found');
                }
                // Check if subdivision name already exists in the new division
                const nameInNewDivision = await context.prisma.subdivision.findFirst({
                    where: {
                        AND: [
                            { name: { equals: updateData.name || existingSubdivision.name, mode: 'insensitive' } },
                            { divisionId: input.divisionId },
                        ],
                    },
                });
                if (nameInNewDivision) {
                    throw new apollo_server_express_1.UserInputError('Subdivision name already exists in the target division');
                }
                updateData.divisionId = input.divisionId;
            }
            const subdivision = await context.prisma.subdivision.update({
                where: { subdivisionId },
                data: updateData,
                include: {
                    division: true,
                    _count: {
                        select: { leads: true }
                    }
                },
            });
            return subdivision;
        },
        deleteSubdivision: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const subdivisionId = parseInt(args.id);
            // Check if subdivision exists
            const existingSubdivision = await context.prisma.subdivision.findUnique({
                where: { subdivisionId },
                include: {
                    leads: true,
                },
            });
            if (!existingSubdivision) {
                throw new apollo_server_express_1.UserInputError('Subdivision not found');
            }
            // Check if subdivision has associated leads
            if (existingSubdivision.leads.length > 0) {
                throw new apollo_server_express_1.UserInputError('Cannot delete subdivision with associated leads');
            }
            await context.prisma.subdivision.delete({
                where: { subdivisionId },
            });
            return true;
        },
        bulkCreateSubdivisions: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { inputs } = args;
            if (!inputs || inputs.length === 0) {
                throw new apollo_server_express_1.UserInputError('At least one subdivision input is required');
            }
            // Validate all inputs
            for (const input of inputs) {
                if (!input.name || input.name.trim() === '') {
                    throw new apollo_server_express_1.UserInputError('All subdivision names are required');
                }
                if (!input.divisionId) {
                    throw new apollo_server_express_1.UserInputError('Division ID is required for all subdivisions');
                }
                // Verify division exists
                const division = await context.prisma.division.findUnique({
                    where: { divisionId: input.divisionId },
                });
                if (!division) {
                    throw new apollo_server_express_1.UserInputError(`Division not found for ID: ${input.divisionId}`);
                }
            }
            // Group by division and check for duplicates within each division
            const subdivisionsByDivision = inputs.reduce((acc, input) => {
                const divisionId = input.divisionId;
                const name = input.name.trim().toLowerCase();
                if (!acc[divisionId])
                    acc[divisionId] = [];
                if (acc[divisionId].includes(name)) {
                    throw new apollo_server_express_1.UserInputError(`Duplicate subdivision name '${input.name}' in division ${divisionId}`);
                }
                acc[divisionId].push(name);
                return acc;
            }, {});
            // Check if any names already exist in their respective divisions
            for (const [divisionId, names] of Object.entries(subdivisionsByDivision)) {
                const existingSubdivisions = await context.prisma.subdivision.findMany({
                    where: {
                        AND: [
                            { divisionId: parseInt(divisionId) },
                            { name: { in: names, mode: 'insensitive' } }
                        ]
                    }
                });
                if (existingSubdivisions.length > 0) {
                    const existingNames = existingSubdivisions.map(s => s.name);
                    throw new apollo_server_express_1.UserInputError(`Subdivision names already exist in division ${divisionId}: ${existingNames.join(', ')}`);
                }
            }
            // Create all subdivisions
            const subdivisions = await Promise.all(inputs.map((input) => context.prisma.subdivision.create({
                data: {
                    name: input.name.trim(),
                    divisionId: input.divisionId,
                },
                include: {
                    division: true,
                    _count: {
                        select: { leads: true }
                    }
                },
            })));
            return subdivisions;
        },
    },
};
//# sourceMappingURL=subdivisions.js.map