import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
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
export declare function createContext({ req, res }: {
    req: Request;
    res: Response;
}): Promise<Context>;
//# sourceMappingURL=context.d.ts.map