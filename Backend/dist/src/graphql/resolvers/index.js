"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = void 0;
const graphql_scalars_1 = require("graphql-scalars");
const auth_1 = require("./auth");
const users_1 = require("./users");
const leads_1 = require("./leads");
const followups_1 = require("./followups");
const leadLogs_1 = require("./leadLogs");
const divisions_1 = require("./divisions");
const subdivisions_1 = require("./subdivisions");
const branches_1 = require("./branches");
const roles_1 = require("./roles");
const dealers_1 = require("./dealers");
// Custom scalar for BigInt
const BigIntResolver = {
    serialize: (value) => value.toString(),
    parseValue: (value) => BigInt(value),
    parseLiteral: (ast) => BigInt(ast.value),
};
exports.resolvers = {
    DateTime: graphql_scalars_1.DateTimeResolver,
    BigInt: BigIntResolver,
    Query: {
        ...auth_1.authResolvers.Query,
        ...users_1.userResolvers.Query,
        ...leads_1.leadResolvers.Query,
        ...followups_1.followupResolvers.Query,
        ...leadLogs_1.leadLogResolvers.Query,
        ...divisions_1.divisionResolvers.Query,
        ...subdivisions_1.subdivisionResolvers.Query,
        ...branches_1.branchResolvers.Query,
        ...roles_1.roleResolvers.Query,
        ...dealers_1.dealerResolvers.Query,
    },
    Mutation: {
        ...auth_1.authResolvers.Mutation,
        ...users_1.userResolvers.Mutation,
        ...leads_1.leadResolvers.Mutation,
        ...followups_1.followupResolvers.Mutation,
        ...leadLogs_1.leadLogResolvers.Mutation,
        ...divisions_1.divisionResolvers.Mutation,
        ...subdivisions_1.subdivisionResolvers.Mutation,
        ...branches_1.branchResolvers.Mutation,
        ...roles_1.roleResolvers.Mutation,
        ...dealers_1.dealerResolvers.Mutation,
    },
    // Type resolvers for nested fields
    User: {
        role: async (parent, args, context) => {
            return context.prisma.role.findUnique({
                where: { roleId: parent.roleId },
            });
        },
        dealer: async (parent, args, context) => {
            if (!parent.dealerId)
                return null;
            return context.prisma.dealer.findUnique({
                where: { dealerId: parent.dealerId },
            });
        },
        assignedLeads: async (parent, args, context) => {
            return context.prisma.lead.findMany({
                where: { assignToId: parent.userId },
            });
        },
        createdLeads: async (parent, args, context) => {
            return context.prisma.lead.findMany({
                where: { createdById: parent.userId },
            });
        },
    },
    Lead: {
        branch: async (parent, args, context) => {
            if (!parent.branchId)
                return null;
            return context.prisma.branch.findUnique({
                where: { branchId: parent.branchId },
            });
        },
        division: async (parent, args, context) => {
            if (!parent.divisionId)
                return null;
            return context.prisma.division.findUnique({
                where: { divisionId: parent.divisionId },
            });
        },
        subdivision: async (parent, args, context) => {
            if (!parent.subdivisionId)
                return null;
            return context.prisma.subDivision.findUnique({
                where: { subdivisionId: parent.subdivisionId },
            });
        },
        assignTo: async (parent, args, context) => {
            if (!parent.assignToId)
                return null;
            return context.prisma.user.findUnique({
                where: { userId: parent.assignToId },
            });
        },
        createdBy: async (parent, args, context) => {
            if (!parent.createdById)
                return null;
            return context.prisma.user.findUnique({
                where: { userId: parent.createdById },
            });
        },
        followups: async (parent, args, context) => {
            return context.prisma.followup.findMany({
                where: { leadId: parent.leadId },
                orderBy: { entryDate: 'desc' },
            });
        },
        leadLogs: async (parent, args, context) => {
            return context.prisma.leadLog.findMany({
                where: { leadId: parent.leadId },
                orderBy: { entryDate: 'desc' },
            });
        },
    },
    Division: {
        subdivisions: async (parent, args, context) => {
            return context.prisma.subDivision.findMany({
                where: { divisionId: parent.divisionId },
            });
        },
        leads: async (parent, args, context) => {
            return context.prisma.lead.findMany({
                where: { divisionId: parent.divisionId },
            });
        },
    },
    SubDivision: {
        division: async (parent, args, context) => {
            if (!parent.divisionId)
                return null;
            return context.prisma.division.findUnique({
                where: { divisionId: parent.divisionId },
            });
        },
        leads: async (parent, args, context) => {
            return context.prisma.lead.findMany({
                where: { subdivisionId: parent.subdivisionId },
            });
        },
    },
    Followup: {
        lead: async (parent, args, context) => {
            if (!parent.leadId)
                return null;
            return context.prisma.lead.findUnique({
                where: { leadId: parent.leadId },
            });
        },
        user: async (parent, args, context) => {
            if (!parent.userId)
                return null;
            return context.prisma.user.findUnique({
                where: { userId: parent.userId },
            });
        },
    },
    LeadLog: {
        lead: async (parent, args, context) => {
            if (!parent.leadId)
                return null;
            return context.prisma.lead.findUnique({
                where: { leadId: parent.leadId },
            });
        },
        user: async (parent, args, context) => {
            if (!parent.userId)
                return null;
            return context.prisma.user.findUnique({
                where: { userId: parent.userId },
            });
        },
        followup: async (parent, args, context) => {
            if (!parent.followupId)
                return null;
            return context.prisma.followup.findUnique({
                where: { followupId: parent.followupId },
            });
        },
    },
};
//# sourceMappingURL=index.js.map