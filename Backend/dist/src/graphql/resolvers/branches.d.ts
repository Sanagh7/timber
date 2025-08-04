import { Context } from '../context';
export declare const branchResolvers: {
    Query: {
        branches: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    _count: {
                        leads: number;
                    };
                    leads: ({
                        assignTo: {
                            userId: number;
                            fullName: string;
                            email: string | null;
                            contact: bigint;
                            password: string;
                            roleId: number;
                            dealerId: number | null;
                            image: string | null;
                            gender: import(".prisma/client").$Enums.Gender;
                            country: string | null;
                            status: import(".prisma/client").$Enums.Status;
                            dateJoined: Date | null;
                            createdAt: Date;
                            updatedAt: Date;
                        } | null;
                        createdBy: {
                            userId: number;
                            fullName: string;
                            email: string | null;
                            contact: bigint;
                            password: string;
                            roleId: number;
                            dealerId: number | null;
                            image: string | null;
                            gender: import(".prisma/client").$Enums.Gender;
                            country: string | null;
                            status: import(".prisma/client").$Enums.Status;
                            dateJoined: Date | null;
                            createdAt: Date;
                            updatedAt: Date;
                        } | null;
                    } & {
                        email: string | null;
                        contact: bigint | null;
                        gender: import(".prisma/client").$Enums.Gender | null;
                        createdAt: Date;
                        updatedAt: Date;
                        name: string;
                        address: string | null;
                        city: string | null;
                        landmark: string | null;
                        leadId: number;
                        leadType: import(".prisma/client").$Enums.LeadType | null;
                        source: string | null;
                        category: string | null;
                        panVat: string | null;
                        companyName: string | null;
                        branchId: number | null;
                        subbranch: string | null;
                        tentativeVisitDate: Date | null;
                        tentativePurchaseDate: Date | null;
                        divisionId: number | null;
                        subdivisionId: number | null;
                        assignToId: number | null;
                        createdById: number | null;
                        isCustomer: boolean;
                    })[];
                } & {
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
            _count: {
                leads: number;
            };
            leads: ({
                division: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    divisionId: number;
                } | null;
                subdivision: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    divisionId: number | null;
                    subdivisionId: number;
                } | null;
                assignTo: {
                    userId: number;
                    fullName: string;
                    email: string | null;
                    contact: bigint;
                    password: string;
                    roleId: number;
                    dealerId: number | null;
                    image: string | null;
                    gender: import(".prisma/client").$Enums.Gender;
                    country: string | null;
                    status: import(".prisma/client").$Enums.Status;
                    dateJoined: Date | null;
                    createdAt: Date;
                    updatedAt: Date;
                } | null;
                createdBy: {
                    userId: number;
                    fullName: string;
                    email: string | null;
                    contact: bigint;
                    password: string;
                    roleId: number;
                    dealerId: number | null;
                    image: string | null;
                    gender: import(".prisma/client").$Enums.Gender;
                    country: string | null;
                    status: import(".prisma/client").$Enums.Status;
                    dateJoined: Date | null;
                    createdAt: Date;
                    updatedAt: Date;
                } | null;
            } & {
                email: string | null;
                contact: bigint | null;
                gender: import(".prisma/client").$Enums.Gender | null;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                address: string | null;
                city: string | null;
                landmark: string | null;
                leadId: number;
                leadType: import(".prisma/client").$Enums.LeadType | null;
                source: string | null;
                category: string | null;
                panVat: string | null;
                companyName: string | null;
                branchId: number | null;
                subbranch: string | null;
                tentativeVisitDate: Date | null;
                tentativePurchaseDate: Date | null;
                divisionId: number | null;
                subdivisionId: number | null;
                assignToId: number | null;
                createdById: number | null;
                isCustomer: boolean;
            })[];
        } & {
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