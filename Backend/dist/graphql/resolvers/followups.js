"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.followupResolvers = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.followupResolvers = {
    Query: {
        followups: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { first, after, leadId, userId, followupType, status, dateFrom, dateTo } = args;
            const take = Math.min(first || 20, 100);
            const skip = after ? 1 : 0;
            const where = {};
            if (leadId)
                where.leadId = parseInt(leadId);
            if (userId)
                where.userId = parseInt(userId);
            if (followupType)
                where.followupType = followupType;
            if (status)
                where.status = status;
            if (dateFrom && dateTo) {
                where.followupDate = {
                    gte: new Date(dateFrom),
                    lte: new Date(dateTo),
                };
            }
            else if (dateFrom) {
                where.followupDate = {
                    gte: new Date(dateFrom),
                };
            }
            else if (dateTo) {
                where.followupDate = {
                    lte: new Date(dateTo),
                };
            }
            const followups = await context.prisma.followup.findMany({
                where,
                take,
                skip: after ? skip : 0,
                cursor: after ? { followupId: parseInt(after) } : undefined,
                orderBy: { followupDate: 'desc' },
                include: {
                    lead: {
                        include: {
                            branch: true,
                            division: true,
                            subdivision: true,
                        }
                    },
                    user: {
                        include: { role: true, dealer: true }
                    },
                    leadLogs: {
                        include: { user: true }
                    },
                },
            });
            const totalCount = await context.prisma.followup.count({ where });
            const hasNextPage = followups.length === take;
            return {
                edges: followups.map(followup => ({
                    node: followup,
                    cursor: followup.followupId.toString(),
                })),
                pageInfo: {
                    hasNextPage,
                    hasPreviousPage: !!after,
                    startCursor: followups.length > 0 ? followups[0].followupId.toString() : null,
                    endCursor: followups.length > 0 ? followups[followups.length - 1].followupId.toString() : null,
                },
                totalCount,
            };
        },
        followup: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const followup = await context.prisma.followup.findUnique({
                where: { followupId: parseInt(args.id) },
                include: {
                    lead: {
                        include: {
                            branch: true,
                            division: true,
                            subdivision: true,
                            assignedTo: true,
                            createdBy: true,
                        }
                    },
                    user: {
                        include: { role: true, dealer: true }
                    },
                    leadLogs: {
                        include: { user: true }
                    },
                },
            });
            if (!followup) {
                throw new apollo_server_express_1.UserInputError('Followup not found');
            }
            return followup;
        },
        overdueFollowups: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const followupsResolver = exports.followupResolvers.Query.followups;
            return followupsResolver(_, {
                ...args,
                dateTo: today.toISOString(),
                status: 'PENDING'
            }, context);
        },
        pendingFollowups: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const followupsResolver = exports.followupResolvers.Query.followups;
            return followupsResolver(_, {
                ...args,
                status: 'PENDING'
            }, context);
        },
        completedFollowups: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const followupsResolver = exports.followupResolvers.Query.followups;
            return followupsResolver(_, {
                ...args,
                status: 'COMPLETED'
            }, context);
        },
    },
    Mutation: {
        createFollowup: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { input } = args;
            const { leadId, followupDate, followupType, followupRemarks, status, notes } = input;
            // Validate required fields
            if (!leadId || !followupDate || !followupType || !followupRemarks) {
                throw new apollo_server_express_1.UserInputError('Lead ID, followup date, type, and remarks are required');
            }
            // Verify lead exists
            const lead = await context.prisma.lead.findUnique({
                where: { leadId },
            });
            if (!lead) {
                throw new apollo_server_express_1.UserInputError('Lead not found');
            }
            const followup = await context.prisma.followup.create({
                data: {
                    leadId,
                    userId: context.user.userId,
                    followupDate: new Date(followupDate),
                    followupType: followupType,
                    followupRemarks,
                    status: status || 'PENDING',
                    notes,
                },
                include: {
                    lead: {
                        include: {
                            branch: true,
                            division: true,
                            subdivision: true,
                        }
                    },
                    user: {
                        include: { role: true, dealer: true }
                    },
                },
            });
            await context.prisma.leadLog.create({
                data: {
                    leadId,
                    userId: context.user.userId,
                    followupId: followup.followupId,
                    remarks: `Followup created: ${followupRemarks}`,
                },
            });
            return followup;
        },
        updateFollowup: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { id, input } = args;
            const followupId = parseInt(id);
            // Check if followup exists
            const existingFollowup = await context.prisma.followup.findUnique({
                where: { followupId },
            });
            if (!existingFollowup) {
                throw new apollo_server_express_1.UserInputError('Followup not found');
            }
            const updateData = {};
            if (input.followupDate)
                updateData.followupDate = new Date(input.followupDate);
            if (input.followupType)
                updateData.followupType = input.followupType;
            if (input.followupRemarks)
                updateData.followupRemarks = input.followupRemarks;
            if (input.status)
                updateData.status = input.status;
            if (input.notes)
                updateData.notes = input.notes;
            // Set completed date if status is being set to completed
            if (input.status === 'COMPLETED' && existingFollowup.status !== 'COMPLETED') {
                updateData.completedAt = new Date();
            }
            else if (input.status !== 'COMPLETED' && existingFollowup.status === 'COMPLETED') {
                updateData.completedAt = null;
            }
            const followup = await context.prisma.followup.update({
                where: { followupId },
                data: updateData,
                include: {
                    lead: {
                        include: {
                            branch: true,
                            division: true,
                            subdivision: true,
                        }
                    },
                    user: {
                        include: { role: true, dealer: true }
                    },
                },
            });
            // Create lead log
            await context.prisma.leadLog.create({
                data: {
                    leadId: followup.leadId,
                    userId: context.user.userId,
                    followupId: followup.followupId,
                    remarks: `Followup updated: ${followup.followupRemarks}`,
                },
            });
            return followup;
        },
        markFollowupCompleted: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const followupId = parseInt(args.id);
            // Check if followup exists
            const existingFollowup = await context.prisma.followup.findUnique({
                where: { followupId },
            });
            if (!existingFollowup) {
                throw new apollo_server_express_1.UserInputError('Followup not found');
            }
            const followup = await context.prisma.followup.update({
                where: { followupId },
                data: {
                    status: 'COMPLETED',
                    completedAt: new Date(),
                    notes: args.notes || existingFollowup.notes,
                },
                include: {
                    lead: {
                        include: {
                            branch: true,
                            division: true,
                            subdivision: true,
                        }
                    },
                    user: {
                        include: { role: true, dealer: true }
                    },
                },
            });
            // Create lead log
            await context.prisma.leadLog.create({
                data: {
                    leadId: followup.leadId,
                    userId: context.user.userId,
                    followupId: followup.followupId,
                    remarks: `Followup marked as completed`,
                },
            });
            return followup;
        },
        markFollowupCancelled: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const followupId = parseInt(args.id);
            // Check if followup exists
            const existingFollowup = await context.prisma.followup.findUnique({
                where: { followupId },
            });
            if (!existingFollowup) {
                throw new apollo_server_express_1.UserInputError('Followup not found');
            }
            const followup = await context.prisma.followup.update({
                where: { followupId },
                data: {
                    status: 'CANCELLED',
                    notes: args.notes || existingFollowup.notes,
                },
                include: {
                    lead: {
                        include: {
                            branch: true,
                            division: true,
                            subdivision: true,
                        }
                    },
                    user: {
                        include: { role: true, dealer: true }
                    },
                },
            });
            // Create lead log
            await context.prisma.leadLog.create({
                data: {
                    leadId: followup.leadId,
                    userId: context.user.userId,
                    followupId: followup.followupId,
                    remarks: `Followup cancelled`,
                },
            });
            return followup;
        },
        deleteFollowup: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const followupId = parseInt(args.id);
            // Check if followup exists
            const existingFollowup = await context.prisma.followup.findUnique({
                where: { followupId },
                include: {
                    leadLogs: true,
                },
            });
            if (!existingFollowup) {
                throw new apollo_server_express_1.UserInputError('Followup not found');
            }
            // Delete in transaction to handle related records
            await context.prisma.$transaction(async (prisma) => {
                // Delete related lead logs first
                await prisma.leadLog.deleteMany({
                    where: { followupId },
                });
                // Delete the followup
                await prisma.followup.delete({
                    where: { followupId },
                });
            });
            return true;
        },
    },
};
//# sourceMappingURL=followups.js.map