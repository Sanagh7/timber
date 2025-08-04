import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Context } from '../context';
import { AuthenticationError, ForbiddenError } from 'apollo-server-express';

export const authResolvers = {
  Query: {
    me: async (parent: any, args: any, context: Context) => {
      if (!context.user) {
        throw new AuthenticationError('You must be logged in to access this resource');
      }

      return context.prisma.user.findUnique({
        where: { userId: context.user.userId },
        include: {
          role: true,
          dealer: true,
        },
      });
    },
  },

  Mutation: {
    login: async (parent: any, { email, password }: { email: string; password: string }, context: Context) => {
      const user = await context.prisma.user.findFirst({
        where: {
          email: email,
          status: 'ACTIVE',
        },
        include: {
          role: true,
          dealer: true,
        },
      });

      if (!user) {
        throw new AuthenticationError('Invalid email or password');
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        throw new AuthenticationError('Invalid email or password');
      }

      const token = jwt.sign(
        { 
          userId: user.userId, 
          email: user.email, 
          roleId: user.roleId 
        },
        process.env.JWT_SECRET!,
        { expiresIn: '24h' }
      );

      return {
        token,
        user,
      };
    },

    register: async (parent: any, { input }: { input: any }, context: Context) => {
      // Check if user already exists
      const existingUser = await context.prisma.user.findFirst({
        where: {
          OR: [
            { email: input.email },
            { contact: input.contact },
          ],
        },
      });

      if (existingUser) {
        throw new Error('User with this email or contact already exists');
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(input.password, 12);

      // Create user
      const user = await context.prisma.user.create({
        data: {
          ...input,
          password: hashedPassword,
        },
        include: {
          role: true,
          dealer: true,
        },
      });

      // Generate token
      const token = jwt.sign(
        { 
          userId: user.userId, 
          email: user.email, 
          roleId: user.roleId 
        },
        process.env.JWT_SECRET!,
        { expiresIn: '24h' }
      );

      return {
        token,
        user,
      };
    },
  },
};
