import { Context } from '../context';
export declare const authResolvers: {
    Query: {
        me: (parent: any, args: any, context: Context) => Promise<({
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
        }) | null>;
    };
    Mutation: {
        login: (parent: any, { email, password }: {
            email: string;
            password: string;
        }, context: Context) => Promise<{
            token: string;
            user: {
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
            };
        }>;
        register: (parent: any, { input }: {
            input: any;
        }, context: Context) => Promise<{
            token: string;
            user: {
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
            };
        }>;
    };
};
//# sourceMappingURL=auth.d.ts.map