import { Context } from '../context';
export declare const resolvers: {
    DateTime: import("graphql").GraphQLScalarType<Date, Date>;
    BigInt: {
        serialize: (value: any) => any;
        parseValue: (value: any) => bigint;
        parseLiteral: (ast: any) => bigint;
    };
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
        leadLogs: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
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
                    followup: ({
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
                    }) | null;
                } & {
                    userId: number | null;
                    leadId: number | null;
                    entryDate: Date;
                    followupId: number | null;
                    leadlogId: number;
                    remarks: string | null;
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
        leadLog: (_: any, args: {
            id: string;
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
            followup: ({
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
            }) | null;
        } & {
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        }>;
        leadLogsByLead: (_: any, args: {
            leadId: string;
        }, context: Context) => Promise<({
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
            followup: ({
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
            }) | null;
        } & {
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        })[]>;
        leadLogsByUser: (_: any, args: {
            userId: string;
        }, context: Context) => Promise<({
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
            followup: ({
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
            }) | null;
        } & {
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        })[]>;
        recentLeadLogs: (_: any, args: {
            limit?: number;
        }, context: Context) => Promise<({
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
            followup: ({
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
            }) | null;
        } & {
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        })[]>;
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
        leads: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    followups: ({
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
                    })[];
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
                        followup: {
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
                        } | null;
                    } & {
                        userId: number | null;
                        leadId: number | null;
                        entryDate: Date;
                        followupId: number | null;
                        leadlogId: number;
                        remarks: string | null;
                    })[];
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
                    subdivision: ({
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
                    }) | null;
                    assignTo: ({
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
                    createdBy: ({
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
        lead: (_: any, args: {
            id: string;
        }, context: Context) => Promise<{
            followups: ({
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
            })[];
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
                followup: {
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
                } | null;
            } & {
                userId: number | null;
                leadId: number | null;
                entryDate: Date;
                followupId: number | null;
                leadlogId: number;
                remarks: string | null;
            })[];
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
            subdivision: ({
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
            }) | null;
            assignTo: ({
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
            createdBy: ({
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
        }>;
        customers: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    followups: ({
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
                    })[];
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
                        followup: {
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
                        } | null;
                    } & {
                        userId: number | null;
                        leadId: number | null;
                        entryDate: Date;
                        followupId: number | null;
                        leadlogId: number;
                        remarks: string | null;
                    })[];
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
                    subdivision: ({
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
                    }) | null;
                    assignTo: ({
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
                    createdBy: ({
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
        afterVisitLeads: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
                    followups: ({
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
                    })[];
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
                        followup: {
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
                        } | null;
                    } & {
                        userId: number | null;
                        leadId: number | null;
                        entryDate: Date;
                        followupId: number | null;
                        leadlogId: number;
                        remarks: string | null;
                    })[];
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
                    subdivision: ({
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
                    }) | null;
                    assignTo: ({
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
                    createdBy: ({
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
        createLeadLog: (_: any, args: any, context: Context) => Promise<{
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
            followup: ({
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
            }) | null;
        } & {
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        }>;
        updateLeadLog: (_: any, args: any, context: Context) => Promise<{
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
            followup: ({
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
            }) | null;
        } & {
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
        createLead: (_: any, args: any, context: Context) => Promise<any>;
        updateLead: (_: any, args: any, context: Context) => Promise<{
            followups: ({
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
            })[];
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
                followup: {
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
                } | null;
            } & {
                userId: number | null;
                leadId: number | null;
                entryDate: Date;
                followupId: number | null;
                leadlogId: number;
                remarks: string | null;
            })[];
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
        }>;
        assignLeadToUser: (_: any, args: any, context: Context) => Promise<{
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
        }>;
        deleteLead: (_: any, args: {
            id: string;
        }, context: Context) => Promise<boolean>;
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
    User: {
        role: (parent: any, args: any, context: Context) => Promise<{
            roleId: number;
            createdAt: Date;
            updatedAt: Date;
            roleName: string;
        } | null>;
        dealer: (parent: any, args: any, context: Context) => Promise<{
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
        } | null>;
        assignedLeads: (parent: any, args: any, context: Context) => Promise<{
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
        }[]>;
        createdLeads: (parent: any, args: any, context: Context) => Promise<{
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
        }[]>;
    };
    Lead: {
        branch: (parent: any, args: any, context: Context) => Promise<{
            createdAt: Date;
            updatedAt: Date;
            name: string;
            branchId: number;
        } | null>;
        division: (parent: any, args: any, context: Context) => Promise<{
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number;
        } | null>;
        subdivision: (parent: any, args: any, context: Context) => Promise<{
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number | null;
            subdivisionId: number;
        } | null>;
        assignTo: (parent: any, args: any, context: Context) => Promise<{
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
        } | null>;
        createdBy: (parent: any, args: any, context: Context) => Promise<{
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
        } | null>;
        followups: (parent: any, args: any, context: Context) => Promise<{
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
        }[]>;
        leadLogs: (parent: any, args: any, context: Context) => Promise<{
            userId: number | null;
            leadId: number | null;
            entryDate: Date;
            followupId: number | null;
            leadlogId: number;
            remarks: string | null;
        }[]>;
    };
    Division: {
        subdivisions: (parent: any, args: any, context: Context) => Promise<{
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number | null;
            subdivisionId: number;
        }[]>;
        leads: (parent: any, args: any, context: Context) => Promise<{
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
        }[]>;
    };
    SubDivision: {
        division: (parent: any, args: any, context: Context) => Promise<{
            createdAt: Date;
            updatedAt: Date;
            name: string;
            divisionId: number;
        } | null>;
        leads: (parent: any, args: any, context: Context) => Promise<{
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
        }[]>;
    };
    Followup: {
        lead: (parent: any, args: any, context: Context) => Promise<{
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
        } | null>;
        user: (parent: any, args: any, context: Context) => Promise<{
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
        } | null>;
    };
    LeadLog: {
        lead: (parent: any, args: any, context: Context) => Promise<{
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
        } | null>;
        user: (parent: any, args: any, context: Context) => Promise<{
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
        } | null>;
        followup: (parent: any, args: any, context: Context) => Promise<{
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
        } | null>;
    };
};
//# sourceMappingURL=index.d.ts.map