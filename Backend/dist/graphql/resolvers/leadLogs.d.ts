import { Context } from '../context';
export declare const leadLogResolvers: {
    Query: {
        leadLogs: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    userId: number | null;
                    leadId: number | null;
                    entryDate: Date;
                    followupId: number | null;
                    leadlogId: number;
                    remarks: string | null;
                };
                cursor: any;
            }[];
            pageInfo: {
                hasNextPage: boolean;
                hasPreviousPage: boolean;
                startCursor: any;
                endCursor: any;
            };
            totalCount: number;
        }>;
        leadLog: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        }>;
        leadLogsByLead: (_: any, args: {
            leadId: string;
        }, context: Context) => Promise<{
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        }[]>;
        leadLogsByUser: (_: any, args: {
            userId: string;
        }, context: Context) => Promise<{
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        }[]>;
        recentLeadLogs: (_: any, args: {
            limit?: number;
        }, context: Context) => Promise<{
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        }[]>;
    };
    Mutation: {
        createLeadLog: (_: any, args: any, context: Context) => Promise<{
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        }>;
        updateLeadLog: (_: any, args: any, context: Context) => Promise<{
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        }>;
        deleteLeadLog: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
        bulkCreateLeadLogs: (_: any, args: any, context: Context) => Promise<any[]>;
    };
};
//# sourceMappingURL=leadLogs.d.ts.map