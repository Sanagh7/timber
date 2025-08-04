import { Context } from '../context';
export declare const branchResolvers: {
    Query: {
        branches: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    branchId: number;
                };
                cursor: string;
            }[];
            pageInfo: {
                hasNextPage: boolean;
                hasPreviousPage: boolean;
                startCursor: string | null;
                endCursor: string | null;
            };
            totalCount: number;
        }>;
        branch: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            createdAt: Date;
            updatedAt: Date;
            name: string;
            branchId: number;
        }>;
        allBranches: (_: any, __: any, context: Context) => Promise<({
            _count: {
                leads: number;
            };
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            branchId: number;
        })[]>;
    };
    Mutation: {
        createBranch: (_: any, args: any, context: Context) => Promise<{
            _count: {
                leads: number;
            };
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            branchId: number;
        }>;
        updateBranch: (_: any, args: any, context: Context) => Promise<{
            _count: {
                leads: number;
            };
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            branchId: number;
        }>;
        deleteBranch: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
        bulkCreateBranches: (_: any, args: any, context: Context) => Promise<any[]>;
        bulkDeleteBranches: (_: any, args: {
            ids: string[];
        }, context: Context) => Promise<boolean>;
    };
};
//# sourceMappingURL=branches.d.ts.map