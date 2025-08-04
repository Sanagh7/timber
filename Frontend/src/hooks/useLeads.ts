import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import {
  ALL_LEADS_QUERY,
  RAW_LEADS_QUERY,
  CUSTOMER_LEADS_QUERY,
  LEADS_BY_USER_QUERY,
  CREATE_LEAD_MUTATION,
  UPDATE_LEAD_MUTATION,
  DELETE_LEAD_MUTATION,
} from '@/lib/graphql/queries';

export interface LeadInput {
  name: string;
  contact: string;
  address?: string;
  email?: string;
  gender?: string;
  city?: string;
  landmark?: string;
  leadType?: string;
  source?: string;
  category?: string;
  panVat?: string;
  companyName?: string;
  branch?: string;
  tentetiveVisitDate?: string;
  tentetivePurchaseDate?: string;
  divisionId?: number;
  subdivisionId?: number;
  assignTo?: string;
  isCustomer?: boolean;
  remarks?: string;
}

export interface Lead extends LeadInput {
  leadId: number;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  division?: {
    divisionId: number;
    divisionName: string;
  };
  subdivision?: {
    subdivisionId: number;
    subdivisionName: string;
  };
}

// Custom hooks for lead operations
export function useLeads(filter?: any, skip?: number, take?: number, options?: any) {
  return useQuery(ALL_LEADS_QUERY, {
    variables: { filter, skip, take },
    errorPolicy: 'all',
    ...options,
  });
}

export function useRawLeads(skip?: number, take?: number, options?: any) {
  return useQuery(RAW_LEADS_QUERY, {
    variables: { skip, take },
    errorPolicy: 'all',
    ...options,
  });
}

export function useCustomerLeads(skip?: number, take?: number, options?: any) {
  return useQuery(CUSTOMER_LEADS_QUERY, {
    variables: { skip, take },
    errorPolicy: 'all',
    ...options,
  });
}

export function useLeadsByUser(userId?: number, skip?: number, take?: number, options?: any) {
  return useQuery(LEADS_BY_USER_QUERY, {
    variables: { userId, skip, take },
    errorPolicy: 'all',
    ...options,
  });
}

export function useCreateLead() {
  return useMutation(CREATE_LEAD_MUTATION, {
    refetchQueries: [
      { query: ALL_LEADS_QUERY },
      { query: RAW_LEADS_QUERY },
      { query: LEADS_BY_USER_QUERY },
    ],
  });
}

export function useUpdateLead() {
  return useMutation(UPDATE_LEAD_MUTATION, {
    refetchQueries: [
      { query: ALL_LEADS_QUERY },
      { query: RAW_LEADS_QUERY },
      { query: LEADS_BY_USER_QUERY },
    ],
  });
}

export function useDeleteLead() {
  return useMutation(DELETE_LEAD_MUTATION, {
    refetchQueries: [
      { query: ALL_LEADS_QUERY },
      { query: RAW_LEADS_QUERY },
      { query: LEADS_BY_USER_QUERY },
    ],
  });
}

// Utility function to transform GraphQL lead data to frontend format
export function transformLeadData(edges: any[]): Lead[] {
  return edges.map(({ node }) => ({
    lead_id: node.leadId,
    leadId: node.leadId,
    name: node.name,
    contact: node.contact,
    address: node.address,
    email: node.email,
    gender: node.gender,
    city: node.city,
    landmark: node.landmark,
    lead_type: node.leadType,
    leadType: node.leadType,
    source: node.source,
    category: node.category,
    pan_vat: node.panVat,
    panVat: node.panVat,
    company_name: node.companyName,
    companyName: node.companyName,
    branch: node.branch,
    tentetive_visit_date: node.tentetiveVisitDate,
    tentetiveVisitDate: node.tentetiveVisitDate,
    tentetive_purchase_date: node.tentetivePurchaseDate,
    tentetivePurchaseDate: node.tentetivePurchaseDate,
    division_id: node.divisionId,
    divisionId: node.divisionId,
    subdivision_id: node.subdivisionId,
    subdivisionId: node.subdivisionId,
    assign_to: node.assignTo,
    assignTo: node.assignTo,
    is_customer: node.isCustomer,
    isCustomer: node.isCustomer,
    remarks: node.remarks,
    created_at: node.createdAt,
    createdAt: node.createdAt,
    updated_at: node.updatedAt,
    updatedAt: node.updatedAt,
    created_by: node.createdBy,
    createdBy: node.createdBy,
    division: node.division,
    subdivision: node.subdivision,
  }));
}
