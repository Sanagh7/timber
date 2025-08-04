import { Context } from '../context';
export declare const subdivisionResolvers: {
    Query: {
        subdivisions: (_: any, args: any, context: Context) => Promise<{
            edges: any;
            pageInfo: {
                hasNextPage: boolean;
                hasPreviousPage: boolean;
                startCursor: any;
                endCursor: any;
            };
            totalCount: any;
        }>;
        subdivision: (_: any, args: {
            id: string;
        }, context: Context) => Promise<any>;
        allSubdivisions: (_: any, __: any, context: Context) => Promise<any>;
        subdivisionsByDivision: (_: any, args: {
            divisionId: string;
        }, context: Context) => Promise<any>;
    };
    Mutation: {
        createSubdivision: (_: any, args: any, context: Context) => Promise<any>;
        updateSubdivision: (_: any, args: any, context: Context) => Promise<any>;
        deleteSubdivision: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
        bulkCreateSubdivisions: (_: any, args: any, context: Context) => Promise<any[]>;
    };
};
//# sourceMappingURL=subdivisions.d.ts.map