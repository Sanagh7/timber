"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createContext = createContext;
const client_1 = require("@prisma/client");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma = new client_1.PrismaClient();
async function createContext({ req, res }) {
    let user;
    try {
        const authHeader = req.headers.authorization;
        if (authHeader) {
            const token = authHeader.replace('Bearer ', '');
            const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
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
    }
    catch (error) {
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
//# sourceMappingURL=context.js.map