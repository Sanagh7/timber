import { Context } from '../context';
export declare const leadResolvers: {
    Query: {
        leads: (_: any, args: any, context: Context) => Promise<{
            edges: {
                node: {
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
    };
    Mutation: {
        createLead: (_: any, args: any, context: Context) => Promise<any>;
        updateLead: (_: any, args: any, context: Context) => Promise<{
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
    };
};
//# sourceMappingURL=leads.d.ts.map