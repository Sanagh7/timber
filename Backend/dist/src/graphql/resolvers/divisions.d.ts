import { Context } from '../context';
export declare const divisionResolvers: {
    Query: {
        divisions: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    _count: {
                        leads: number;
                        subdivisions: number;
                    };
                    leads: {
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
                    }[];
                    subdivisions: {
                        createdAt: Date;
                        updatedAt: Date;
                        name: string;
                        divisionId: number | null;
                        subdivisionId: number;
                    }[];
                } & {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    divisionId: number;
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
        division: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            _count: {
                leads: number;
                subdivisions: number;
            };
            leads: ({
                branch: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    branchId: number;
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
            subdivisions: ({
                _count: {
                    leads: number;
                };
                leads: {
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
                }[];
            } & {
                createdAt: Date;
                updatedAt: Date;
                name: string;
                divisionId: number | null;
                subdivisionId: number;
            })[];
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number;
        }>;
        allDivisions: (_: any, __: any, context: Context) => Promise<({
            _count: {
                leads: number;
                subdivisions: number;
            };
            subdivisions: {
                createdAt: Date;
                updatedAt: Date;
                name: string;
                divisionId: number | null;
                subdivisionId: number;
            }[];
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number;
        })[]>;
    };
    Mutation: {
        createDivision: (_: any, args: any, context: Context) => Promise<{
            _count: {
                leads: number;
                subdivisions: number;
            };
            subdivisions: {
                createdAt: Date;
                updatedAt: Date;
                name: string;
                divisionId: number | null;
                subdivisionId: number;
            }[];
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number;
        }>;
        updateDivision: (_: any, args: any, context: Context) => Promise<{
            _count: {
                leads: number;
                subdivisions: number;
            };
            subdivisions: {
                createdAt: Date;
                updatedAt: Date;
                name: string;
                divisionId: number | null;
                subdivisionId: number;
            }[];
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number;
        }>;
        deleteDivision: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
        bulkCreateDivisions: (_: any, args: any, context: Context) => Promise<any[]>;
    };
};
//# sourceMappingURL=divisions.d.ts.map