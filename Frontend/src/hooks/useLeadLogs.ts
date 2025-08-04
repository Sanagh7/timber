import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import { 
  ALL_LEADLOGS_QUERY,
  LEADLOGS_BY_USER_QUERY
} from '@/lib/graphql/queries';

export interface LeadLog {
  leadlogId: number;
  leadId: number;
  remarks?: string;
  entryDate: string;
  userId: number;
  followupId?: number;
  lead?: {
    leadId: number;
    name: string;
    contact?: string;
    email?: string;
  };
  user?: {
    userId: number;
    fullName: string;
  };
  // Legacy fields for backward compatibility
  leadLogId?: number;
  actionType?: string;
  actionDetails?: string;
  actionDate?: string;
  actionBy?: number;
  createdAt?: string;
}

export const useLeadLogs = (skip?: number, take?: number) => {
  const { data, loading, error, refetch, fetchMore } = useQuery(ALL_LEADLOGS_QUERY, {
    variables: { skip, take }
  });

  // Transform data to add backward compatibility fields
  const transformedLeadLogs = data?.leadLogs?.edges?.map((edge: any) => {
    const node = edge.node;
    return {
      ...node,
      // Add backward compatibility fields
      leadLogId: node.leadlogId,
      actionType: node.remarks ? 'update' : 'create',
      actionDetails: node.remarks,
      actionDate: node.entryDate,
      actionBy: node.userId,
      createdAt: node.entryDate,
    };
  }) || [];

  return {
    leadLogs: transformedLeadLogs,
    pageInfo: data?.leadLogs?.pageInfo,
    totalCount: data?.leadLogs?.totalCount,
    loading,
    error,
    refetch,
    fetchMore
  };
};

export const useLeadLogsByUser = (userId: number, skip?: number, take?: number) => {
  const { data, loading, error, refetch, fetchMore } = useQuery(LEADLOGS_BY_USER_QUERY, {
    variables: { userId: userId.toString(), skip, take }
  });

  // Transform data to add backward compatibility fields
  const transformedLeadLogs = data?.leadLogsByUser?.edges?.map((edge: any) => {
    const node = edge.node;
    return {
      ...node,
      // Add backward compatibility fields
      leadLogId: node.leadlogId,
      actionType: node.remarks ? 'update' : 'create',
      actionDetails: node.remarks,
      actionDate: node.entryDate,
      actionBy: node.userId,
      createdAt: node.entryDate,
    };
  }) || [];

  return {
    leadLogs: transformedLeadLogs,
    pageInfo: data?.leadLogsByUser?.pageInfo,
    totalCount: data?.leadLogsByUser?.totalCount,
    loading,
    error,
    refetch,
    fetchMore
  };
};
