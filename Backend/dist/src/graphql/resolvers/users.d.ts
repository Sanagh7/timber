import { Context } from '../context';
export declare const userResolvers: {
    Query: {
        users: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    role: {
                        roleId: number;
                        createdAt: Date;
                        updatedAt: Date;
                        roleName: string;
                    };
                    dealer: {
                        email: string | null;
                        contact: bigint;
                        dealerId: number;
                        country: string | null;
                        status: import(".prisma/client").$Enums.Status;
                        createdAt: Date;
                        updatedAt: Date;
                        name: string;
                        address: string | null;
                        city: string | null;
                        landmark: string | null;
                        state: string | null;
                        pincode: string | null;
                    } | null;
                    assignedLeads: {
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
                    createdLeads: {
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
        user: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            role: {
                roleId: number;
                createdAt: Date;
                updatedAt: Date;
                roleName: string;
            };
            dealer: {
                email: string | null;
                contact: bigint;
                dealerId: number;
                country: string | null;
                status: import(".prisma/client").$Enums.Status;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                address: string | null;
                city: string | null;
                landmark: string | null;
                state: string | null;
                pincode: string | null;
            } | null;
            assignedLeads: {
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
            createdLeads: {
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
            followups: {
                userId: number | null;
                status: import(".prisma/client").$Enums.FollowupStatus | null;
                updatedAt: Date;
                leadId: number | null;
                entryDate: Date;
                followupId: number;
                followupDate: Date | null;
                followupType: import(".prisma/client").$Enums.FollowupType | null;
                followupRemarks: string | null;
                notes: string | null;
                completedAt: Date | null;
            }[];
            leadLogs: {
                userId: number | null;
                leadId: number | null;
                entryDate: Date;
                followupId: number | null;
                leadlogId: number;
                remarks: string | null;
            }[];
        } & {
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
        }>;
        allUsers: (_: any, __: any, context: Context) => Promise<({
            role: {
                roleId: number;
                createdAt: Date;
                updatedAt: Date;
                roleName: string;
            };
            dealer: {
                email: string | null;
                contact: bigint;
                dealerId: number;
                country: string | null;
                status: import(".prisma/client").$Enums.Status;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                address: string | null;
                city: string | null;
                landmark: string | null;
                state: string | null;
                pincode: string | null;
            } | null;
        } & {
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
        })[]>;
    };
    Mutation: {
        createUser: (_: any, args: any, context: Context) => Promise<{
            role: {
                roleId: number;
                createdAt: Date;
                updatedAt: Date;
                roleName: string;
            };
            dealer: {
                email: string | null;
                contact: bigint;
                dealerId: number;
                country: string | null;
                status: import(".prisma/client").$Enums.Status;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                address: string | null;
                city: string | null;
                landmark: string | null;
                state: string | null;
                pincode: string | null;
            } | null;
        } & {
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
        }>;
        updateUser: (_: any, args: any, context: Context) => Promise<{
            role: {
                roleId: number;
                createdAt: Date;
                updatedAt: Date;
                roleName: string;
            };
            dealer: {
                email: string | null;
                contact: bigint;
                dealerId: number;
                country: string | null;
                status: import(".prisma/client").$Enums.Status;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                address: string | null;
                city: string | null;
                landmark: string | null;
                state: string | null;
                pincode: string | null;
            } | null;
        } & {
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
        }>;
        deleteUser: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
    };
};
//# sourceMappingURL=users.d.ts.map