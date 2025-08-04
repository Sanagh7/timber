import { Context } from '../context';
import { AuthenticationError, UserInputError } from 'apollo-server-express';

export const leadLogResolvers = {
  Query: {
    leadLogs: async (_: any, args: { skip?: number, take?: number }, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const take = Math.min(args.take || 20, 100);
      const skip = args.skip || 0;

      const leadLogs = await context.prisma.leadLog.findMany({
        take,
        skip,
        orderBy: { entryDate: 'desc' },
        include: {
          lead: {
            include: {
              branch: true,
              division: true,
              subdivision: true,
              assignTo: true,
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

      const totalCount = await context.prisma.leadLog.count();
      const hasNextPage = skip + leadLogs.length < totalCount;
      const hasPreviousPage = skip > 0;

      return {
        edges: leadLogs.map(leadLog => ({
          node: leadLog,
          cursor: leadLog.leadlogId.toString(),
        })),
        pageInfo: {
          hasNextPage,
          hasPreviousPage,
          startCursor: leadLogs.length > 0 ? leadLogs[0].leadlogId.toString() : null,
          endCursor: leadLogs.length > 0 ? leadLogs[leadLogs.length - 1].leadlogId.toString() : null,
        },
        totalCount,
      };
    },

    leadLog: async (_: any, args: { id: string }, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const leadLog = await context.prisma.leadLog.findUnique({
        where: { leadlogId: parseInt(args.id) },
        include: {
          lead: {
            include: {
              branch: true,
              division: true,
              subdivision: true,
              assignTo: true,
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
        throw new UserInputError('Lead log not found');
      }

      return leadLog;
    },

    leadLogsByLead: async (_: any, args: { leadId: string }, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const leadId = parseInt(args.leadId);

      // Verify lead exists
      const lead = await context.prisma.lead.findUnique({
        where: { leadId },
      });
      if (!lead) {
        throw new UserInputError('Lead not found');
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
              assignTo: true,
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

    leadLogsByUser: async (_: any, args: { userId: string, skip?: number, take?: number }, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const userId = parseInt(args.userId);
      const take = Math.min(args.take || 20, 100);
      const skip = args.skip || 0;

      // Verify user exists
      const user = await context.prisma.user.findUnique({
        where: { userId },
      });
      if (!user) {
        throw new UserInputError('User not found');
      }

      const where = { userId };

      const leadLogs = await context.prisma.leadLog.findMany({
        where,
        take,
        skip,
        orderBy: { entryDate: 'desc' },
        include: {
          lead: {
            include: {
              branch: true,
              division: true,
              subdivision: true,
              assignTo: true,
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
      const hasNextPage = skip + leadLogs.length < totalCount;
      const hasPreviousPage = skip > 0;

      return {
        edges: leadLogs.map(leadLog => ({
          node: leadLog,
          cursor: leadLog.leadlogId.toString(),
        })),
        pageInfo: {
          hasNextPage,
          hasPreviousPage,
          startCursor: leadLogs.length > 0 ? leadLogs[0].leadlogId.toString() : null,
          endCursor: leadLogs.length > 0 ? leadLogs[leadLogs.length - 1].leadlogId.toString() : null,
        },
        totalCount,
      };
    },

    recentLeadLogs: async (_: any, args: { limit?: number }, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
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
              assignTo: true,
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
    createLeadLog: async (_: any, args: any, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const { input } = args;
      const { leadId, remarks, followupId } = input;

      // Validate required fields
      if (!leadId || !remarks) {
        throw new UserInputError('Lead ID and remarks are required');
      }

      // Verify lead exists
      const lead = await context.prisma.lead.findUnique({
        where: { leadId },
      });
      if (!lead) {
        throw new UserInputError('Lead not found');
      }

      // Verify followup exists if provided
      if (followupId) {
        const followup = await context.prisma.followup.findUnique({
          where: { followupId },
        });
        if (!followup) {
          throw new UserInputError('Followup not found');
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
              assignTo: true,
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

    updateLeadLog: async (_: any, args: any, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const { id, input } = args;
      const leadlogId = parseInt(id);

      // Check if lead log exists
      const existingLeadLog = await context.prisma.leadLog.findUnique({
        where: { leadlogId },
      });
      if (!existingLeadLog) {
        throw new UserInputError('Lead log not found');
      }

      // Only allow the creator or admin to update
      if (existingLeadLog.userId !== context.user.userId && context.user.roleId !== 1) {
        throw new UserInputError('Not authorized to update this lead log');
      }

      const updateData: any = {};

      if (input.remarks) updateData.remarks = input.remarks;
      
      if (input.followupId !== undefined) {
        if (input.followupId) {
          const followup = await context.prisma.followup.findUnique({
            where: { followupId: input.followupId },
          });
          if (!followup) {
            throw new UserInputError('Followup not found');
          }
          updateData.followupId = input.followupId;
        } else {
          updateData.followupId = null;
        }
      }

      const leadLog = await context.prisma.leadLog.update({
        where: { leadlogId },
        data: updateData,
        include: {
          lead: {
            include: {
              branch: true,
              division: true,
              subdivision: true,
              assignTo: true,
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

    deleteLeadLog: async (_: any, args: { id: string }, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const leadlogId = parseInt(args.id);

      // Check if lead log exists
      const existingLeadLog = await context.prisma.leadLog.findUnique({
        where: { leadlogId },
      });
      if (!existingLeadLog) {
        throw new UserInputError('Lead log not found');
      }

      // Only allow the creator or admin to delete
      if (existingLeadLog.userId !== context.user.userId && context.user.roleId !== 1) {
        throw new UserInputError('Not authorized to delete this lead log');
      }

      await context.prisma.leadLog.delete({
        where: { leadlogId },
      });

      return true;
    },

    bulkCreateLeadLogs: async (_: any, args: any, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const { inputs } = args;

      if (!inputs || inputs.length === 0) {
        throw new UserInputError('At least one lead log input is required');
      }

      // Validate all inputs
      for (const input of inputs) {
        if (!input.leadId || !input.remarks) {
          throw new UserInputError('Lead ID and remarks are required for all inputs');
        }

        // Verify lead exists
        const lead = await context.prisma.lead.findUnique({
          where: { leadId: input.leadId },
        });
        if (!lead) {
          throw new UserInputError(`Lead not found for ID: ${input.leadId}`);
        }

        // Verify followup exists if provided
        if (input.followupId) {
          const followup = await context.prisma.followup.findUnique({
            where: { followupId: input.followupId },
          });
          if (!followup) {
            throw new UserInputError(`Followup not found for ID: ${input.followupId}`);
          }
        }
      }

      // Create all lead logs
      const leadLogs = await Promise.all(
        inputs.map((input: any) =>
          context.prisma.leadLog.create({
            data: {
              leadId: input.leadId,
              userId: context.user!.userId,
              remarks: input.remarks,
              followupId: input.followupId || null,
            },
            include: {
              lead: {
                include: {
                  branch: true,
                  division: true,
                  subdivision: true,
                  assignTo: true,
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
          })
        )
      );

      return leadLogs;
    },
  },
};
