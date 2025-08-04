import { Context } from '../context';
export declare const subdivisionResolvers: {
    Query: {
        subdivisions: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    _count: {
                        leads: number;
                    };
                    division: {
                        createdAt: Date;
                        updatedAt: Date;
                        name: string;
                        divisionId: number;
                    } | null;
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
                    divisionId: number | null;
                    subdivisionId: number;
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
        subdivision: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            _count: {
                leads: number;
            };
            division: {
                createdAt: Date;
                updatedAt: Date;
                name: string;
                divisionId: number;
            } | null;
            leads: ({
                branch: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    branchId: number;
                } | null;
                division: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    divisionId: number;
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
            divisionId: number | null;
            subdivisionId: number;
        }>;
        allSubdivisions: (_: any, __: any, context: Context) => Promise<({
            _count: {
                leads: number;
            };
            division: {
                createdAt: Date;
                updatedAt: Date;
                name: string;
                divisionId: number;
            } | null;
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number | null;
            subdivisionId: number;
        })[]>;
        subdivisionsByDivision: (_: any, args: {
            divisionId: string;
        }, context: Context) => Promise<({
            _count: {
                leads: number;
            };
            division: {
                createdAt: Date;
                updatedAt: Date;
                name: string;
                divisionId: number;
            } | null;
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
        })[]>;
    };
    Mutation: {
        createSubdivision: (_: any, args: any, context: Context) => Promise<{
            _count: {
                leads: number;
            };
            division: {
                createdAt: Date;
                updatedAt: Date;
                name: string;
                divisionId: number;
            } | null;
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number | null;
            subdivisionId: number;
        }>;
        updateSubdivision: (_: any, args: any, context: Context) => Promise<{
            _count: {
                leads: number;
            };
            division: {
                createdAt: Date;
                updatedAt: Date;
                name: string;
                divisionId: number;
            } | null;
        } & {
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number | null;
            subdivisionId: number;
        }>;
        deleteSubdivision: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
        bulkCreateSubdivisions: (_: any, args: any, context: Context) => Promise<any[]>;
    };
};
//# sourceMappingURL=subdivisions.d.ts.map