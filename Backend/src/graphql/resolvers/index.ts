import { DateTimeResolver } from 'graphql-scalars';
import { Context } from '../context';
import { authResolvers } from './auth';
import { userResolvers } from './users';
import { leadResolvers } from './leads';
import { followupResolvers } from './followups';
import { leadLogResolvers } from './leadLogs';
import { divisionResolvers } from './divisions';
import { subdivisionResolvers } from './subdivisions';
import { branchResolvers } from './branches';
import { roleResolvers } from './roles';
import { dealerResolvers } from './dealers';

// Custom scalar for BigInt
const BigIntResolver = {
  serialize: (value: any) => value.toString(),
  parseValue: (value: any) => BigInt(value),
  parseLiteral: (ast: any) => BigInt(ast.value),
};

export const resolvers = {
  DateTime: DateTimeResolver,
  BigInt: BigIntResolver,

  Query: {
    ...authResolvers.Query,
    ...userResolvers.Query,
    ...leadResolvers.Query,
    ...followupResolvers.Query,
    ...leadLogResolvers.Query,
    ...divisionResolvers.Query,
    ...subdivisionResolvers.Query,
    ...branchResolvers.Query,
    ...roleResolvers.Query,
    ...dealerResolvers.Query,
  },

  Mutation: {
    ...authResolvers.Mutation,
    ...userResolvers.Mutation,
    ...leadResolvers.Mutation,
    ...followupResolvers.Mutation,
    ...leadLogResolvers.Mutation,
    ...divisionResolvers.Mutation,
    ...subdivisionResolvers.Mutation,
    ...branchResolvers.Mutation,
    ...roleResolvers.Mutation,
    ...dealerResolvers.Mutation,
  },

  // Type resolvers for nested fields
  User: {
    role: async (parent: any, args: any, context: Context) => {
      return context.prisma.role.findUnique({
        where: { roleId: parent.roleId },
      });
    },
    dealer: async (parent: any, args: any, context: Context) => {
      if (!parent.dealerId) return null;
      return context.prisma.dealer.findUnique({
        where: { dealerId: parent.dealerId },
      });
    },
    assignedLeads: async (parent: any, args: any, context: Context) => {
      return context.prisma.lead.findMany({
        where: { assignToId: parent.userId },
      });
    },
    createdLeads: async (parent: any, args: any, context: Context) => {
      return context.prisma.lead.findMany({
        where: { createdById: parent.userId },
      });
    },
  },

  Lead: {
    branch: async (parent: any, args: any, context: Context) => {
      if (!parent.branchId) return null;
      return context.prisma.branch.findUnique({
        where: { branchId: parent.branchId },
      });
    },
    division: async (parent: any, args: any, context: Context) => {
      if (!parent.divisionId) return null;
      return context.prisma.division.findUnique({
        where: { divisionId: parent.divisionId },
      });
    },
    subdivision: async (parent: any, args: any, context: Context) => {
      if (!parent.subdivisionId) return null;
      return context.prisma.subDivision.findUnique({
        where: { subdivisionId: parent.subdivisionId },
      });
    },
    assignTo: async (parent: any, args: any, context: Context) => {
      if (!parent.assignToId) return null;
      return context.prisma.user.findUnique({
        where: { userId: parent.assignToId },
      });
    },
    createdBy: async (parent: any, args: any, context: Context) => {
      if (!parent.createdById) return null;
      return context.prisma.user.findUnique({
        where: { userId: parent.createdById },
      });
    },
    followups: async (parent: any, args: any, context: Context) => {
      return context.prisma.followup.findMany({
        where: { leadId: parent.leadId },
        orderBy: { entryDate: 'desc' },
      });
    },
    leadLogs: async (parent: any, args: any, context: Context) => {
      return context.prisma.leadLog.findMany({
        where: { leadId: parent.leadId },
        orderBy: { entryDate: 'desc' },
      });
    },
  },

  Division: {
    subdivisions: async (parent: any, args: any, context: Context) => {
      return context.prisma.subDivision.findMany({
        where: { divisionId: parent.divisionId },
      });
    },
    leads: async (parent: any, args: any, context: Context) => {
      return context.prisma.lead.findMany({
        where: { divisionId: parent.divisionId },
      });
    },
  },

  SubDivision: {
    division: async (parent: any, args: any, context: Context) => {
      if (!parent.divisionId) return null;
      return context.prisma.division.findUnique({
        where: { divisionId: parent.divisionId },
      });
    },
    leads: async (parent: any, args: any, context: Context) => {
      return context.prisma.lead.findMany({
        where: { subdivisionId: parent.subdivisionId },
      });
    },
  },

  Followup: {
    lead: async (parent: any, args: any, context: Context) => {
      if (!parent.leadId) return null;
      return context.prisma.lead.findUnique({
        where: { leadId: parent.leadId },
      });
    },
    user: async (parent: any, args: any, context: Context) => {
      if (!parent.userId) return null;
      return context.prisma.user.findUnique({
        where: { userId: parent.userId },
      });
    },
  },

  LeadLog: {
    lead: async (parent: any, args: any, context: Context) => {
      if (!parent.leadId) return null;
      return context.prisma.lead.findUnique({
        where: { leadId: parent.leadId },
      });
    },
    user: async (parent: any, args: any, context: Context) => {
      if (!parent.userId) return null;
      return context.prisma.user.findUnique({
        where: { userId: parent.userId },
      });
    },
    followup: async (parent: any, args: any, context: Context) => {
      if (!parent.followupId) return null;
      return context.prisma.followup.findUnique({
        where: { followupId: parent.followupId },
      });
    },
  },
};
