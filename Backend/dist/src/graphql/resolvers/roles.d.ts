import { Context } from '../context';
export declare const roleResolvers: {
    Query: {
        roles: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    _count: {
                        users: number;
                    };
                    users: ({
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
                    })[];
                } & {
                    roleId: number;
                    createdAt: Date;
                    updatedAt: Date;
                    roleName: string;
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
        role: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            _count: {
                users: number;
            };
            users: ({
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
            })[];
        } & {
            roleId: number;
            createdAt: Date;
            updatedAt: Date;
            roleName: string;
        }>;
        allRoles: (_: any, __: any, context: Context) => Promise<({
            _count: {
                users: number;
            };
        } & {
            roleId: number;
            createdAt: Date;
            updatedAt: Date;
            roleName: string;
        })[]>;
        availableRoles: (_: any, __: any, context: Context) => Promise<({
            _count: {
                users: number;
            };
        } & {
            roleId: number;
            createdAt: Date;
            updatedAt: Date;
            roleName: string;
        })[]>;
    };
    Mutation: {
        createRole: (_: any, args: any, context: Context) => Promise<{
            _count: {
                users: number;
            };
        } & {
            roleId: number;
            createdAt: Date;
            updatedAt: Date;
            roleName: string;
        }>;
        updateRole: (_: any, args: any, context: Context) => Promise<{
            _count: {
                users: number;
            };
        } & {
            roleId: number;
            createdAt: Date;
            updatedAt: Date;
            roleName: string;
        }>;
        deleteRole: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
        bulkCreateRoles: (_: any, args: any, context: Context) => Promise<any[]>;
        assignRoleToUser: (_: any, args: {
            userId: string;
            roleId: string;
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
    };
};
//# sourceMappingURL=roles.d.ts.map