"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadLogResolvers = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.leadLogResolvers = {
    Query: {
        leadLogs: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { first, after, leadId, userId, followupId, dateFrom, dateTo } = args;
            const take = Math.min(first || 20, 100);
            const skip = after ? 1 : 0;
            const where = {};
            if (leadId)
                where.leadId = parseInt(leadId);
            if (userId)
                where.userId = parseInt(userId);
            if (followupId)
                where.followupId = parseInt(followupId);
            if (dateFrom && dateTo) {
                where.entryDate = {
                    gte: new Date(dateFrom),
                    lte: new Date(dateTo),
                };
            }
            else if (dateFrom) {
                where.entryDate = {
                    gte: new Date(dateFrom),
                };
            }
            else if (dateTo) {
                where.entryDate = {
                    lte: new Date(dateTo),
                };
            }
            const leadLogs = await context.prisma.leadLog.findMany({
                where,
                take,
                skip: after ? skip : 0,
                cursor: after ? { leadLogId: parseInt(after) } : undefined,
                orderBy: { entryDate: 'desc' },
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
                    followup: {
                        include: { user: true }
                    },
                },
            });
            const totalCount = await context.prisma.leadLog.count({ where });
            const hasNextPage = leadLogs.length === take;
            return {
                edges: leadLogs.map(leadLog => ({
                    node: leadLog,
                    cursor: leadLog.leadLogId.toString(),
                })),
                pageInfo: {
                    hasNextPage,
                    hasPreviousPage: !!after,
                    startCursor: leadLogs.length > 0 ? leadLogs[0].leadLogId.toString() : null,
                    endCursor: leadLogs.length > 0 ? leadLogs[leadLogs.length - 1].leadLogId.toString() : null,
                },
                totalCount,
            };
        },
        leadLog: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const leadLog = await context.prisma.leadLog.findUnique({
                where: { leadLogId: parseInt(args.id) },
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
                    followup: {
                        include: { user: true }
                    },
                },
            });
            if (!leadLog) {
                throw new apollo_server_express_1.UserInputError('Lead log not found');
            }
            return leadLog;
        },
        leadLogsByLead: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const leadId = parseInt(args.leadId);
            // Verify lead exists
            const lead = await context.prisma.lead.findUnique({
                where: { leadId },
            });
            if (!lead) {
                throw new apollo_server_express_1.UserInputError('Lead not found');
            }
            const leadLogs = await context.prisma.leadLog.findMany({
                where: { leadId },
                orderBy: { entryDate: 'desc' },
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
                    followup: {
                        include: { user: true }
                    },
                },
            });
            return leadLogs;
        },
        leadLogsByUser: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const userId = parseInt(args.userId);
            // Verify user exists
            const user = await context.prisma.user.findUnique({
                where: { userId },
            });
            if (!user) {
                throw new apollo_server_express_1.UserInputError('User not found');
            }
            const leadLogs = await context.prisma.leadLog.findMany({
                where: { userId },
                orderBy: { entryDate: 'desc' },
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
                    followup: {
                        include: { user: true }
                    },
                },
            });
            return leadLogs;
        },
        recentLeadLogs: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const limit = Math.min(args.limit || 10, 50);
            const leadLogs = await context.prisma.leadLog.findMany({
                take: limit,
                orderBy: { entryDate: 'desc' },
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
                    followup: {
                        include: { user: true }
                    },
                },
            });
            return leadLogs;
        },
    },
    Mutation: {
        createLeadLog: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { input } = args;
            const { leadId, remarks, followupId } = input;
            // Validate required fields
            if (!leadId || !remarks) {
                throw new apollo_server_express_1.UserInputError('Lead ID and remarks are required');
            }
            // Verify lead exists
            const lead = await context.prisma.lead.findUnique({
                where: { leadId },
            });
            if (!lead) {
                throw new apollo_server_express_1.UserInputError('Lead not found');
            }
            // Verify followup exists if provided
            if (followupId) {
                const followup = await context.prisma.followup.findUnique({
                    where: { followupId },
                });
                if (!followup) {
                    throw new apollo_server_express_1.UserInputError('Followup not found');
                }
            }
            const leadLog = await context.prisma.leadLog.create({
                data: {
                    leadId,
                    userId: context.user.userId,
                    remarks,
                    followupId: followupId || null,
                },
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
                    followup: {
                        include: { user: true }
                    },
                },
            });
            return leadLog;
        },
        updateLeadLog: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { id, input } = args;
            const leadLogId = parseInt(id);
            // Check if lead log exists
            const existingLeadLog = await context.prisma.leadLog.findUnique({
                where: { leadLogId },
            });
            if (!existingLeadLog) {
                throw new apollo_server_express_1.UserInputError('Lead log not found');
            }
            // Only allow the creator or admin to update
            if (existingLeadLog.userId !== context.user.userId && context.user.role.roleId !== 1) {
                throw new apollo_server_express_1.UserInputError('Not authorized to update this lead log');
            }
            const updateData = {};
            if (input.remarks)
                updateData.remarks = input.remarks;
            if (input.followupId !== undefined) {
                if (input.followupId) {
                    const followup = await context.prisma.followup.findUnique({
                        where: { followupId: input.followupId },
                    });
                    if (!followup) {
                        throw new apollo_server_express_1.UserInputError('Followup not found');
                    }
                    updateData.followupId = input.followupId;
                }
                else {
                    updateData.followupId = null;
                }
            }
            const leadLog = await context.prisma.leadLog.update({
                where: { leadLogId },
                data: updateData,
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
                    followup: {
                        include: { user: true }
                    },
                },
            });
            return leadLog;
        },
        deleteLeadLog: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const leadLogId = parseInt(args.id);
            // Check if lead log exists
            const existingLeadLog = await context.prisma.leadLog.findUnique({
                where: { leadLogId },
            });
            if (!existingLeadLog) {
                throw new apollo_server_express_1.UserInputError('Lead log not found');
            }
            // Only allow the creator or admin to delete
            if (existingLeadLog.userId !== context.user.userId && context.user.role.roleId !== 1) {
                throw new apollo_server_express_1.UserInputError('Not authorized to delete this lead log');
            }
            await context.prisma.leadLog.delete({
                where: { leadLogId },
            });
            return true;
        },
        bulkCreateLeadLogs: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { inputs } = args;
            if (!inputs || inputs.length === 0) {
                throw new apollo_server_express_1.UserInputError('At least one lead log input is required');
            }
            // Validate all inputs
            for (const input of inputs) {
                if (!input.leadId || !input.remarks) {
                    throw new apollo_server_express_1.UserInputError('Lead ID and remarks are required for all inputs');
                }
                // Verify lead exists
                const lead = await context.prisma.lead.findUnique({
                    where: { leadId: input.leadId },
                });
                if (!lead) {
                    throw new apollo_server_express_1.UserInputError(`Lead not found for ID: ${input.leadId}`);
                }
                // Verify followup exists if provided
                if (input.followupId) {
                    const followup = await context.prisma.followup.findUnique({
                        where: { followupId: input.followupId },
                    });
                    if (!followup) {
                        throw new apollo_server_express_1.UserInputError(`Followup not found for ID: ${input.followupId}`);
                    }
                }
            }
            // Create all lead logs
            const leadLogs = await Promise.all(inputs.map((input) => context.prisma.leadLog.create({
                data: {
                    leadId: input.leadId,
                    userId: context.user.userId,
                    remarks: input.remarks,
                    followupId: input.followupId || null,
                },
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
                    followup: {
                        include: { user: true }
                    },
                },
            })));
            return leadLogs;
        },
    },
};
//# sourceMappingURL=leadLogs.js.map