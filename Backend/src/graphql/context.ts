import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';

export interface Context {
  prisma: PrismaClient;
  user?: {
    userId: number;
    email: string;
    roleId: number;
  };
  req: Request;
  res: Response;
}

const prisma = new PrismaClient();

export async function createContext({ req, res }: { req: Request; res: Response }): Promise<Context> {
  let user;

  try {
    const authHeader = req.headers.authorization;
    if (authHeader) {
      const token = authHeader.replace('Bearer ', '');
      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
      
      // Verify user still exists in database
      const dbUser = await prisma.user.findUnique({
        where: { userId: decoded.userId },
        select: {
          userId: true,
          email: true,
          roleId: true,
          status: true,
        },
      });

      if (dbUser && dbUser.status === 'ACTIVE') {
        user = {
          userId: dbUser.userId,
          email: dbUser.email || '',
          roleId: dbUser.roleId,
        };
      }
    }
  } catch (error) {
    // Invalid token, user will be undefined
    console.warn('Invalid token provided:', error instanceof Error ? error.message : 'Unknown error');
  }

  return {
    prisma,
    user,
    req,
    res,
  };
}
