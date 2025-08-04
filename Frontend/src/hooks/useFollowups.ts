import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import { 
  ALL_FOLLOWUPS_QUERY,
  OVERDUE_FOLLOWUPS_QUERY,
  PENDING_FOLLOWUPS_QUERY,
  COMPLETED_FOLLOWUPS_QUERY,
  USER_OVERDUE_FOLLOWUPS_QUERY,
  USER_PENDING_FOLLOWUPS_QUERY,
  USER_COMPLETED_FOLLOWUPS_QUERY,
  CREATE_FOLLOWUP_MUTATION
} from '@/lib/graphql/queries';

export interface Followup {
  followupId: number;
  leadId: number;
  followupDate: string;
  followupRemarks?: string;
  followupType: string;
  notes?: string;
  status: string;
  createdAt?: string;
  lead?: {
    leadId: number;
    name: string;
    contact?: string;
    email?: string;
  };
}

export const useFollowups = (skip?: number, take?: number, filter?: any) => {
  const { data, loading, error, refetch, fetchMore } = useQuery(ALL_FOLLOWUPS_QUERY, {
    variables: { skip, take, filter }
  });

  return {
    followups: data?.followups?.followups || [],
    pageInfo: {
      hasNextPage: data?.followups?.hasNextPage || false,
      hasPreviousPage: data?.followups?.hasPreviousPage || false,
    },
    totalCount: data?.followups?.totalCount || 0,
    loading,
    error,
    refetch,
    fetchMore
  };
};

export const useOverdueFollowups = (skip?: number, take?: number) => {
  const { data, loading, error, refetch, fetchMore } = useQuery(OVERDUE_FOLLOWUPS_QUERY, {
    variables: { skip, take }
  });

  return {
    followups: data?.overdueFollowups?.followups || [],
    pageInfo: {
      hasNextPage: data?.overdueFollowups?.hasNextPage || false,
      hasPreviousPage: data?.overdueFollowups?.hasPreviousPage || false,
    },
    totalCount: data?.overdueFollowups?.totalCount || 0,
    loading,
    error,
    refetch,
    fetchMore
  };
};

export const usePendingFollowups = (userId?: number, skip?: number, take?: number) => {
  const { data, loading, error, refetch, fetchMore } = useQuery(PENDING_FOLLOWUPS_QUERY, {
    variables: { skip, take }
  });

  return {
    followups: data?.pendingFollowups?.followups || [],
    pageInfo: {
      hasNextPage: data?.pendingFollowups?.hasNextPage || false,
      hasPreviousPage: data?.pendingFollowups?.hasPreviousPage || false,
    },
    totalCount: data?.pendingFollowups?.totalCount || 0,
    loading,
    error,
    refetch,
    fetchMore
  };
};

export const useCompletedFollowups = (userId?: number, skip?: number, take?: number) => {
  const { data, loading, error, refetch, fetchMore } = useQuery(COMPLETED_FOLLOWUPS_QUERY, {
    variables: { userId, skip, take }
  });

  return {
    followups: data?.completedFollowups?.edges?.map((edge: any) => edge.node) || [],
    pageInfo: data?.completedFollowups?.pageInfo,
    totalCount: data?.completedFollowups?.totalCount,
    loading,
    error,
    refetch,
    fetchMore
  };
};

export const useUserOverdueFollowups = (userId: number, skip?: number, take?: number) => {
  const { data, loading, error, refetch, fetchMore } = useQuery(USER_OVERDUE_FOLLOWUPS_QUERY, {
    variables: { skip, take }
  });

  return {
    followups: data?.overdueFollowups?.followups || [],
    totalCount: data?.overdueFollowups?.totalCount,
    loading,
    error,
    refetch,
    fetchMore
  };
};

export const useUserPendingFollowups = (userId: number, skip?: number, take?: number) => {
  const { data, loading, error, refetch, fetchMore } = useQuery(USER_PENDING_FOLLOWUPS_QUERY, {
    variables: { skip, take }
  });

  return {
    followups: data?.pendingFollowups?.followups || [],
    totalCount: data?.pendingFollowups?.totalCount,
    loading,
    error,
    refetch,
    fetchMore
  };
};

export const useUserCompletedFollowups = (userId: number, skip?: number, take?: number) => {
  const { data, loading, error, refetch } = useQuery(USER_COMPLETED_FOLLOWUPS_QUERY, {
    variables: { 
      userId,
      ...(skip !== undefined && { skip }),
      ...(take !== undefined && { take })
    },
    fetchPolicy: 'cache-and-network',
    errorPolicy: 'all'
  });

  return {
    followups: data?.userCompletedFollowups || [],
    loading,
    error,
    refetch
  };
};

// General hook for user followups (combines all types)
export const useUserFollowups = (userId: number, skip?: number, take?: number) => {
  const { followups: overdue, loading: overdueLoading, error: overdueError } = useUserOverdueFollowups(userId, skip, take);
  const { followups: pending, loading: pendingLoading, error: pendingError } = useUserPendingFollowups(userId, skip, take);
  const { followups: completed, loading: completedLoading, error: completedError } = useUserCompletedFollowups(userId, skip, take);

  return {
    followups: [...overdue, ...pending, ...completed],
    loading: overdueLoading || pendingLoading || completedLoading,
    error: overdueError || pendingError || completedError,
    refetch: () => {
      // This would need to refetch all queries, simplified for now
    }
  };
};

export const useCreateFollowup = () => {
  const client = useApolloClient();
  
  const [createFollowupMutation, { loading, error }] = useMutation(CREATE_FOLLOWUP_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_FOLLOWUPS_QUERY, PENDING_FOLLOWUPS_QUERY, OVERDUE_FOLLOWUPS_QUERY]
      });
    }
  });

  const createFollowup = async (input: { 
    leadId: number; 
    followupDate: string; 
    followupRemarks?: string; 
    followupType: string; 
    notes?: string; 
  }) => {
    return await createFollowupMutation({
      variables: { input }
    });
  };

  return { createFollowup, loading, error };
};
