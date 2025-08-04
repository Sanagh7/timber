import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import { 
  ALL_BRANCHES_QUERY, 
  CREATE_BRANCH_MUTATION, 
  UPDATE_BRANCH_MUTATION, 
  DELETE_BRANCH_MUTATION 
} from '@/lib/graphql/queries';

export interface Branch {
  branchId: number;
  name: string; // Changed from branchName to match GraphQL schema
  createdAt?: string;
}

export const useBranches = () => {
  const { data, loading, error, refetch } = useQuery(ALL_BRANCHES_QUERY);

  return {
    branches: data?.allBranches || [],
    loading,
    error,
    refetch
  };
};

export const useCreateBranch = () => {
  const client = useApolloClient();
  
  const [createBranchMutation, { loading, error }] = useMutation(CREATE_BRANCH_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_BRANCHES_QUERY]
      });
    }
  });

  const createBranch = async (input: { branchName: string; location?: string; manager?: string }) => {
    return await createBranchMutation({
      variables: { input }
    });
  };

  return { createBranch, loading, error };
};

export const useUpdateBranch = () => {
  const client = useApolloClient();
  
  const [updateBranchMutation, { loading, error }] = useMutation(UPDATE_BRANCH_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_BRANCHES_QUERY]
      });
    }
  });

  const updateBranch = async (branchId: number, input: { branchName?: string; location?: string; manager?: string }) => {
    return await updateBranchMutation({
      variables: { branchId, input }
    });
  };

  return { updateBranch, loading, error };
};

export const useDeleteBranch = () => {
  const client = useApolloClient();
  
  const [deleteBranchMutation, { loading, error }] = useMutation(DELETE_BRANCH_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_BRANCHES_QUERY]
      });
    }
  });

  const deleteBranch = async (branchId: number) => {
    return await deleteBranchMutation({
      variables: { branchId }
    });
  };

  return { deleteBranch, loading, error };
};
