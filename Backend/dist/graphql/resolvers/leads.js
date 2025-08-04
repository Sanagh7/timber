"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadResolvers = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.leadResolvers = {
    Query: {
        leads: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { first, after, search, leadType, gender, assignedTo, branchId, divisionId, subdivisionId, isCustomer, createdAt } = args;
            const take = Math.min(first || 20, 100);
            const skip = after ? 1 : 0;
            const where = {};
            if (search) {
                where.OR = [
                    { name: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                    { companyName: { contains: search, mode: 'insensitive' } },
                ];
            }
            if (leadType)
                where.leadType = leadType;
            if (gender)
                where.gender = gender;
            if (assignedTo)
                where.assignToId = parseInt(assignedTo);
            if (branchId)
                where.branchId = parseInt(branchId);
            if (divisionId)
                where.divisionId = parseInt(divisionId);
            if (subdivisionId)
                where.subdivisionId = parseInt(subdivisionId);
            if (typeof isCustomer === 'boolean')
                where.isCustomer = isCustomer;
            if (createdAt) {
                const date = new Date(createdAt);
                const nextDay = new Date(date);
                nextDay.setDate(date.getDate() + 1);
                where.createdAt = {
                    gte: date,
                    lt: nextDay,
                };
            }
            const leads = await context.prisma.lead.findMany({
                where,
                take,
                skip: after ? skip : 0,
                cursor: after ? { leadId: parseInt(after) } : undefined,
                orderBy: { createdAt: 'desc' },
                include: {
                    assignedTo: {
                        include: { role: true, dealer: true }
                    },
                    createdBy: {
                        include: { role: true, dealer: true }
                    },
                    branch: true,
                    division: true,
                    subdivision: {
                        include: { division: true }
                    },
                    followups: {
                        orderBy: { createdAt: 'desc' },
                        take: 5,
                        include: { user: true }
                    },
                    leadLogs: {
                        orderBy: { entryDate: 'desc' },
                        take: 5,
                        include: { user: true, followup: true }
                    },
                },
            });
            const totalCount = await context.prisma.lead.count({ where });
            const hasNextPage = leads.length === take;
            return {
                edges: leads.map(lead => ({
                    node: lead,
                    cursor: lead.leadId.toString(),
                })),
                pageInfo: {
                    hasNextPage,
                    hasPreviousPage: !!after,
                    startCursor: leads.length > 0 ? leads[0].leadId.toString() : null,
                    endCursor: leads.length > 0 ? leads[leads.length - 1].leadId.toString() : null,
                },
                totalCount,
            };
        },
        lead: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const lead = await context.prisma.lead.findUnique({
                where: { leadId: parseInt(args.id) },
                include: {
                    assignedTo: {
                        include: { role: true, dealer: true }
                    },
                    createdBy: {
                        include: { role: true, dealer: true }
                    },
                    branch: true,
                    division: true,
                    subdivision: {
                        include: { division: true }
                    },
                    followups: {
                        orderBy: { createdAt: 'desc' },
                        include: { user: true }
                    },
                    leadLogs: {
                        orderBy: { entryDate: 'desc' },
                        include: { user: true, followup: true }
                    },
                },
            });
            if (!lead) {
                throw new apollo_server_express_1.UserInputError('Lead not found');
            }
            return lead;
        },
        customers: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const leadsResolver = exports.leadResolvers.Query.leads;
            return leadsResolver(_, { ...args, isCustomer: true }, context);
        },
        afterVisitLeads: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const leadsResolver = exports.leadResolvers.Query.leads;
            return leadsResolver(_, { ...args, leadType: 'AFTER_VISIT' }, context);
        },
    },
    Mutation: {
        createLead: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { input } = args;
            const { name, contact, email, gender, address, city, landmark, leadType, source, category, panVat, companyName, branchId, subbranch, tentativeVisitDate, tentativePurchaseDate, divisionId, subdivisionId, assignToId, isCustomer, followup } = input;
            // Validate required fields
            if (!name || !contact) {
                throw new apollo_server_express_1.UserInputError('Name and contact are required');
            }
            // Validate contact format
            const contactStr = contact.toString();
            if (contactStr.length !== 10 || !/^\d{10}$/.test(contactStr)) {
                throw new apollo_server_express_1.UserInputError('Contact must be a 10-digit number');
            }
            // Check if contact already exists
            const existingLead = await context.prisma.lead.findFirst({
                where: { contact: BigInt(contact) },
            });
            if (existingLead) {
                throw new apollo_server_express_1.UserInputError('Contact already exists');
            }
            // Validate foreign keys
            if (divisionId) {
                const division = await context.prisma.division.findUnique({
                    where: { divisionId },
                });
                if (!division) {
                    throw new apollo_server_express_1.UserInputError('Invalid Division ID');
                }
            }
            if (subdivisionId) {
                const subdivision = await context.prisma.subdivision.findUnique({
                    where: { subdivisionId },
                });
                if (!subdivision) {
                    throw new apollo_server_express_1.UserInputError('Invalid Subdivision ID');
                }
            }
            if (branchId) {
                const branch = await context.prisma.branch.findUnique({
                    where: { branchId },
                });
                if (!branch) {
                    throw new apollo_server_express_1.UserInputError('Invalid Branch ID');
                }
            }
            if (assignToId) {
                const user = await context.prisma.user.findUnique({
                    where: { userId: assignToId },
                });
                if (!user) {
                    throw new apollo_server_express_1.UserInputError('Invalid Assign To ID');
                }
            }
            // Use transaction to create lead and related data
            const result = await context.prisma.$transaction(async (prisma) => {
                // Create lead
                const lead = await prisma.lead.create({
                    data: {
                        name,
                        contact: BigInt(contact),
                        email,
                        gender: gender,
                        address,
                        city,
                        landmark,
                        leadType: isCustomer ? 'COMPLETED' : leadType,
                        source,
                        category,
                        panVat,
                        companyName,
                        branchId,
                        subbranch,
                        tentativeVisitDate: tentativeVisitDate ? new Date(tentativeVisitDate) : null,
                        tentativePurchaseDate: tentativePurchaseDate ? new Date(tentativePurchaseDate) : null,
                        divisionId,
                        subdivisionId,
                        assignToId,
                        isCustomer: isCustomer || false,
                        createdById: context.user.userId,
                    },
                    include: {
                        assignedTo: true,
                        createdBy: true,
                        branch: true,
                        division: true,
                        subdivision: true,
                    },
                });
                // Create followup if provided
                if (followup && followup.followupDate && followup.followupType && followup.followupRemarks) {
                    await prisma.followup.create({
                        data: {
                            leadId: lead.leadId,
                            userId: context.user.userId,
                            followupDate: new Date(followup.followupDate),
                            followupType: followup.followupType,
                            followupRemarks: followup.followupRemarks,
                        },
                    });
                }
                // Create lead log
                await prisma.leadLog.create({
                    data: {
                        leadId: lead.leadId,
                        userId: context.user.userId,
                        remarks: 'Lead created',
                    },
                });
                return lead;
            });
            return result;
        },
        updateLead: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { id, input } = args;
            const leadId = parseInt(id);
            // Check if lead exists
            const existingLead = await context.prisma.lead.findUnique({
                where: { leadId },
            });
            if (!existingLead) {
                throw new apollo_server_express_1.UserInputError('Lead not found');
            }
            const updateData = {};
            if (input.name)
                updateData.name = input.name;
            if (input.contact) {
                const contactStr = input.contact.toString();
                if (contactStr.length !== 10 || !/^\d{10}$/.test(contactStr)) {
                    throw new apollo_server_express_1.UserInputError('Contact must be a 10-digit number');
                }
                // Check if contact already exists for another lead
                const contactExists = await context.prisma.lead.findFirst({
                    where: {
                        AND: [
                            { contact: BigInt(input.contact) },
                            { leadId: { not: leadId } },
                        ],
                    },
                });
                if (contactExists) {
                    throw new apollo_server_express_1.UserInputError('Contact already exists');
                }
                updateData.contact = BigInt(input.contact);
            }
            if (input.email)
                updateData.email = input.email;
            if (input.gender)
                updateData.gender = input.gender;
            if (input.address)
                updateData.address = input.address;
            if (input.city)
                updateData.city = input.city;
            if (input.landmark)
                updateData.landmark = input.landmark;
            if (input.leadType)
                updateData.leadType = input.leadType;
            if (input.source)
                updateData.source = input.source;
            if (input.category)
                updateData.category = input.category;
            if (input.panVat)
                updateData.panVat = input.panVat;
            if (input.companyName)
                updateData.companyName = input.companyName;
            if (input.subbranch)
                updateData.subbranch = input.subbranch;
            if (input.tentativeVisitDate)
                updateData.tentativeVisitDate = new Date(input.tentativeVisitDate);
            if (input.tentativePurchaseDate)
                updateData.tentativePurchaseDate = new Date(input.tentativePurchaseDate);
            if (typeof input.isCustomer === 'boolean') {
                updateData.isCustomer = input.isCustomer;
                if (input.isCustomer && !existingLead.isCustomer) {
                    updateData.leadType = 'COMPLETED';
                }
            }
            // Validate foreign keys
            if (input.divisionId) {
                const division = await context.prisma.division.findUnique({
                    where: { divisionId: input.divisionId },
                });
                if (!division) {
                    throw new apollo_server_express_1.UserInputError('Invalid Division ID');
                }
                updateData.divisionId = input.divisionId;
            }
            if (input.subdivisionId) {
                const subdivision = await context.prisma.subdivision.findUnique({
                    where: { subdivisionId: input.subdivisionId },
                });
                if (!subdivision) {
                    throw new apollo_server_express_1.UserInputError('Invalid Subdivision ID');
                }
                updateData.subdivisionId = input.subdivisionId;
            }
            if (input.branchId) {
                const branch = await context.prisma.branch.findUnique({
                    where: { branchId: input.branchId },
                });
                if (!branch) {
                    throw new apollo_server_express_1.UserInputError('Invalid Branch ID');
                }
                updateData.branchId = input.branchId;
            }
            if (input.assignToId) {
                const user = await context.prisma.user.findUnique({
                    where: { userId: input.assignToId },
                });
                if (!user) {
                    throw new apollo_server_express_1.UserInputError('Invalid Assign To ID');
                }
                updateData.assignToId = input.assignToId;
            }
            const lead = await context.prisma.lead.update({
                where: { leadId },
                data: updateData,
                include: {
                    assignedTo: true,
                    createdBy: true,
                    branch: true,
                    division: true,
                    subdivision: true,
                    followups: {
                        orderBy: { createdAt: 'desc' },
                        include: { user: true }
                    },
                    leadLogs: {
                        orderBy: { entryDate: 'desc' },
                        include: { user: true, followup: true }
                    },
                },
            });
            // Create lead log for update
            await context.prisma.leadLog.create({
                data: {
                    leadId,
                    userId: context.user.userId,
                    remarks: 'Lead updated',
                },
            });
            return lead;
        },
        assignLeadToUser: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const { leadId, userId } = args;
            // Verify lead exists
            const lead = await context.prisma.lead.findUnique({
                where: { leadId },
            });
            if (!lead) {
                throw new apollo_server_express_1.UserInputError('Lead not found');
            }
            // Verify user exists
            const user = await context.prisma.user.findUnique({
                where: { userId },
            });
            if (!user) {
                throw new apollo_server_express_1.UserInputError('User not found');
            }
            // Update lead assignment
            const updatedLead = await context.prisma.lead.update({
                where: { leadId },
                data: { assignToId: userId },
                include: {
                    assignedTo: true,
                    createdBy: true,
                    branch: true,
                    division: true,
                    subdivision: true,
                },
            });
            // Create lead log
            await context.prisma.leadLog.create({
                data: {
                    leadId,
                    userId: context.user.userId,
                    remarks: `Lead assigned to ${user.fullName}`,
                },
            });
            return updatedLead;
        },
        deleteLead: async (_, args, context) => {
            if (!context.user) {
                throw new apollo_server_express_1.AuthenticationError('Authentication required');
            }
            const leadId = parseInt(args.id);
            // Check if lead exists
            const existingLead = await context.prisma.lead.findUnique({
                where: { leadId },
                include: {
                    followups: true,
                    leadLogs: true,
                },
            });
            if (!existingLead) {
                throw new apollo_server_express_1.UserInputError('Lead not found');
            }
            // Delete in transaction to handle related records
            await context.prisma.$transaction(async (prisma) => {
                // Delete related records first
                await prisma.leadLog.deleteMany({
                    where: { leadId },
                });
                await prisma.followup.deleteMany({
                    where: { leadId },
                });
                // Delete the lead
                await prisma.lead.delete({
                    where: { leadId },
                });
            });
            return true;
        },
    },
};
//# sourceMappingURL=leads.js.map