import { Context } from '../context';
export declare const followupResolvers: {
    Query: {
        followups: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    leadLogs: ({
                        user: {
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
                        userId: number | null;
                        leadId: number | null;
                        entryDate: Date;
                        followupId: number | null;
                        leadlogId: number;
                        remarks: string | null;
                    })[];
                    user: ({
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
                    }) | null;
                    lead: ({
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
                        subdivision: {
                            createdAt: Date;
                            updatedAt: Date;
                            name: string;
                            divisionId: number | null;
                            subdivisionId: number;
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
                    }) | null;
                } & {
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
        followup: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            leadLogs: ({
                user: {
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
                userId: number | null;
                leadId: number | null;
                entryDate: Date;
                followupId: number | null;
                leadlogId: number;
                remarks: string | null;
            })[];
            user: ({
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
            }) | null;
            lead: ({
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
            }) | null;
        } & {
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
        }>;
        overdueFollowups: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    leadLogs: ({
                        user: {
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
                        userId: number | null;
                        leadId: number | null;
                        entryDate: Date;
                        followupId: number | null;
                        leadlogId: number;
                        remarks: string | null;
                    })[];
                    user: ({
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
                    }) | null;
                    lead: ({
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
                        subdivision: {
                            createdAt: Date;
                            updatedAt: Date;
                            name: string;
                            divisionId: number | null;
                            subdivisionId: number;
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
                    }) | null;
                } & {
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
        pendingFollowups: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    leadLogs: ({
                        user: {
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
                        userId: number | null;
                        leadId: number | null;
                        entryDate: Date;
                        followupId: number | null;
                        leadlogId: number;
                        remarks: string | null;
                    })[];
                    user: ({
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
                    }) | null;
                    lead: ({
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
                        subdivision: {
                            createdAt: Date;
                            updatedAt: Date;
                            name: string;
                            divisionId: number | null;
                            subdivisionId: number;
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
                    }) | null;
                } & {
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
        completedFollowups: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    leadLogs: ({
                        user: {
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
                        userId: number | null;
                        leadId: number | null;
                        entryDate: Date;
                        followupId: number | null;
                        leadlogId: number;
                        remarks: string | null;
                    })[];
                    user: ({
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
                    }) | null;
                    lead: ({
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
                        subdivision: {
                            createdAt: Date;
                            updatedAt: Date;
                            name: string;
                            divisionId: number | null;
                            subdivisionId: number;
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
                    }) | null;
                } & {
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
    };
    Mutation: {
        createFollowup: (_: any, args: any, context: Context) => Promise<{
            user: ({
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
            }) | null;
            lead: ({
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
                subdivision: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    divisionId: number | null;
                    subdivisionId: number;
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
            }) | null;
        } & {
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
        }>;
        updateFollowup: (_: any, args: any, context: Context) => Promise<{
            user: ({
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
            }) | null;
            lead: ({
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
                subdivision: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    divisionId: number | null;
                    subdivisionId: number;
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
            }) | null;
        } & {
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
        }>;
        markFollowupCompleted: (_: any, args: {
            id: string;
            notes?: string;
        }, context: Context) => Promise<{
            user: ({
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
            }) | null;
            lead: ({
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
                subdivision: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    divisionId: number | null;
                    subdivisionId: number;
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
            }) | null;
        } & {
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
        }>;
        markFollowupCancelled: (_: any, args: {
            id: string;
            notes?: string;
        }, context: Context) => Promise<{
            user: ({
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
            }) | null;
            lead: ({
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
                subdivision: {
                    createdAt: Date;
                    updatedAt: Date;
                    name: string;
                    divisionId: number | null;
                    subdivisionId: number;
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
            }) | null;
        } & {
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
        }>;
        deleteFollowup: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
    };
};
//# sourceMappingURL=followups.d.ts.map