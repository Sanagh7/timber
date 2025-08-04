import { Context } from '../context';
import { AuthenticationError, UserInputError } from 'apollo-server-express';

export const branchResolvers = {
  Query: {
    branches: async (_: any, args: any, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const { first, after, search } = args;
      const take = Math.min(first || 20, 100);
      const skip = after ? 1 : 0;

      const where: any = {};
      
      if (search) {
        where.name = { contains: search, mode: 'insensitive' };
      }

      const branches = await context.prisma.branch.findMany({
        where,
        take,
        skip: after ? skip : 0,
        cursor: after ? { branchId: parseInt(after) } : undefined,
        orderBy: { name: 'asc' },
        include: {
          leads: {
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
              assignTo: true,
              createdBy: true,
            }
          },
          _count: {
            select: { leads: true }
          }
        },
      });

      const totalCount = await context.prisma.branch.count({ where });
      const hasNextPage = branches.length === take;

      return {
        edges: branches.map(branch => ({
          node: branch,
          cursor: branch.branchId.toString(),
        })),
        pageInfo: {
          hasNextPage,
          hasPreviousPage: !!after,
          startCursor: branches.length > 0 ? branches[0].branchId.toString() : null,
          endCursor: branches.length > 0 ? branches[branches.length - 1].branchId.toString() : null,
        },
        totalCount,
      };
    },

    branch: async (_: any, args: { id: string }, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const branch = await context.prisma.branch.findUnique({
        where: { branchId: parseInt(args.id) },
        include: {
          leads: {
            orderBy: { createdAt: 'desc' },
            include: {
              assignTo: true,
              createdBy: true,
              division: true,
              subdivision: true,
            }
          },
          _count: {
            select: { leads: true }
          }
        },
      });

      if (!branch) {
        throw new UserInputError('Branch not found');
      }

      return branch;
    },

    allBranches: async (_: any, __: any, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const branches = await context.prisma.branch.findMany({
        orderBy: { name: 'asc' },
        include: {
          _count: {
            select: { leads: true }
          }
        },
      });

      return branches;
    },
  },

  Mutation: {
    createBranch: async (_: any, args: any, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const { input } = args;
      const { name } = input;

      // Validate required fields
      if (!name || name.trim() === '') {
        throw new UserInputError('Branch name is required');
      }

      // Check if branch name already exists
      const existingBranch = await context.prisma.branch.findFirst({
        where: { name: { equals: name.trim(), mode: 'insensitive' } },
      });
      if (existingBranch) {
        throw new UserInputError('Branch name already exists');
      }

      const branch = await context.prisma.branch.create({
        data: {
          name: name.trim(),
        },
        include: {
          _count: {
            select: { leads: true }
          }
        },
      });

      return branch;
    },

    updateBranch: async (_: any, args: any, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const { id, input } = args;
      const branchId = parseInt(id);

      // Check if branch exists
      const existingBranch = await context.prisma.branch.findUnique({
        where: { branchId },
      });
      if (!existingBranch) {
        throw new UserInputError('Branch not found');
      }

      const updateData: any = {};

      if (input.name) {
        const trimmedName = input.name.trim();
        if (trimmedName === '') {
          throw new UserInputError('Branch name cannot be empty');
        }

        // Check if new name already exists for another branch
        const nameExists = await context.prisma.branch.findFirst({
          where: {
            AND: [
              { name: { equals: trimmedName, mode: 'insensitive' } },
              { branchId: { not: branchId } },
            ],
          },
        });
        if (nameExists) {
          throw new UserInputError('Branch name already exists');
        }

        updateData.name = trimmedName;
      }

      const branch = await context.prisma.branch.update({
        where: { branchId },
        data: updateData,
        include: {
          _count: {
            select: { leads: true }
          }
        },
      });

      return branch;
    },

    deleteBranch: async (_: any, args: { id: string }, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const branchId = parseInt(args.id);

      // Check if branch exists
      const existingBranch = await context.prisma.branch.findUnique({
        where: { branchId },
        include: {
          leads: true,
        },
      });
      if (!existingBranch) {
        throw new UserInputError('Branch not found');
      }

      // Check if branch has associated leads
      if (existingBranch.leads.length > 0) {
        throw new UserInputError('Cannot delete branch with associated leads');
      }

      await context.prisma.branch.delete({
        where: { branchId },
      });

      return true;
    },

    bulkCreateBranches: async (_: any, args: any, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const { inputs } = args;

      if (!inputs || inputs.length === 0) {
        throw new UserInputError('At least one branch input is required');
      }

      // Validate all inputs
      const names = inputs.map((input: any) => input.name?.trim()).filter(Boolean);
      if (names.length !== inputs.length) {
        throw new UserInputError('All branch names are required');
      }

      // Check for duplicate names in input
      const duplicateNames = names.filter((name: string, index: number) => 
        names.findIndex((n: string) => n.toLowerCase() === name.toLowerCase()) !== index
      );
      if (duplicateNames.length > 0) {
        const uniqueDuplicates = [...new Set(duplicateNames)];
        throw new UserInputError(`Duplicate names in input: ${uniqueDuplicates.join(', ')}`);
      }

      // Check if any names already exist
      const existingBranches = await context.prisma.branch.findMany({
        where: {
          name: {
            in: names,
            mode: 'insensitive'
          }
        }
      });
      if (existingBranches.length > 0) {
        const existingNames = existingBranches.map(b => b.name);
        throw new UserInputError(`Branch names already exist: ${existingNames.join(', ')}`);
      }

      // Create all branches
      const branches = await Promise.all(
        names.map((name: string) =>
          context.prisma.branch.create({
            data: { name },
            include: {
              _count: {
                select: { leads: true }
              }
            },
          })
        )
      );

      return branches;
    },

    bulkDeleteBranches: async (_: any, args: { ids: string[] }, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('Authentication required');
      }

      const { ids } = args;

      if (!ids || ids.length === 0) {
        throw new UserInputError('At least one branch ID is required');
      }

      const branchIds = ids.map(id => parseInt(id));

      // Check if all branches exist and none have associated leads
      const existingBranches = await context.prisma.branch.findMany({
        where: { branchId: { in: branchIds } },
        include: {
          leads: true,
        },
      });

      if (existingBranches.length !== branchIds.length) {
        const foundIds = existingBranches.map(b => b.branchId);
        const missingIds = branchIds.filter(id => !foundIds.includes(id));
        throw new UserInputError(`Branches not found: ${missingIds.join(', ')}`);
      }

      // Check for branches with associated leads
      const branchesWithLeads = existingBranches.filter(b => b.leads.length > 0);
      if (branchesWithLeads.length > 0) {
        const branchNames = branchesWithLeads.map(b => b.name);
        throw new UserInputError(`Cannot delete branches with associated leads: ${branchNames.join(', ')}`);
      }

      // Delete all branches
      await context.prisma.branch.deleteMany({
        where: { branchId: { in: branchIds } },
      });

      return true;
    },
  },
};
