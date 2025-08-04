import { Context } from '../context';
export declare const dealerResolvers: {
    Query: {
        dealers: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    _count: {
                        users: number;
                    };
                    users: ({
                        role: {
                            roleId: number;
                            createdAt: Date;
                            updatedAt: Date;
                            roleName: string;
                        };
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
        dealer: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            _count: {
                users: number;
            };
            users: ({
                role: {
                    roleId: number;
                    createdAt: Date;
                    updatedAt: Date;
                    roleName: string;
                };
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
        }>;
        allDealers: (_: any, __: any, context: Context) => Promise<({
            _count: {
                users: number;
            };
        } & {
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
        })[]>;
        activeDealers: (_: any, __: any, context: Context) => Promise<({
            _count: {
                users: number;
            };
        } & {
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
        })[]>;
    };
    Mutation: {
        createDealer: (_: any, args: any, context: Context) => Promise<{
            _count: {
                users: number;
            };
        } & {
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
        }>;
        updateDealer: (_: any, args: any, context: Context) => Promise<{
            _count: {
                users: number;
            };
            users: ({
                role: {
                    roleId: number;
                    createdAt: Date;
                    updatedAt: Date;
                    roleName: string;
                };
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
        }>;
        deleteDealer: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
        activateDealer: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            _count: {
                users: number;
            };
            users: ({
                role: {
                    roleId: number;
                    createdAt: Date;
                    updatedAt: Date;
                    roleName: string;
                };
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
        }>;
        deactivateDealer: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            _count: {
                users: number;
            };
            users: ({
                role: {
                    roleId: number;
                    createdAt: Date;
                    updatedAt: Date;
                    roleName: string;
                };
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
        }>;
        bulkCreateDealers: (_: any, args: any, context: Context) => Promise<any[]>;
    };
};
//# sourceMappingURL=dealers.d.ts.map