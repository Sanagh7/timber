import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import { 
  ALL_SUBDIVISIONS_QUERY, 
  CREATE_SUBDIVISION_MUTATION, 
  UPDATE_SUBDIVISION_MUTATION, 
  DELETE_SUBDIVISION_MUTATION 
} from '@/lib/graphql/queries';

export interface SubDivision {
  subdivisionId: number;
  subdivisionName: string;
  divisionId: number;
  description?: string;
  createdAt?: string;
  division?: {
    divisionId: number;
    divisionName: string;
  };
}

export const useSubDivisions = () => {
  const { data, loading, error, refetch } = useQuery(ALL_SUBDIVISIONS_QUERY);

  return {
    subdivisions: data?.allSubdivisions || [],
    loading,
    error,
    refetch
  };
};

export const useCreateSubDivision = () => {
  const client = useApolloClient();
  
  const [createSubDivisionMutation, { loading, error }] = useMutation(CREATE_SUBDIVISION_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_SUBDIVISIONS_QUERY]
      });
    }
  });

  const createSubDivision = async (input: { subdivisionName: string; divisionId: number; description?: string }) => {
    return await createSubDivisionMutation({
      variables: { input }
    });
  };

  return { createSubDivision, loading, error };
};

export const useUpdateSubDivision = () => {
  const client = useApolloClient();
  
  const [updateSubDivisionMutation, { loading, error }] = useMutation(UPDATE_SUBDIVISION_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_SUBDIVISIONS_QUERY]
      });
    }
  });

  const updateSubDivision = async (subdivisionId: number, input: { subdivisionName?: string; divisionId?: number; description?: string }) => {
    return await updateSubDivisionMutation({
      variables: { subdivisionId, input }
    });
  };

  return { updateSubDivision, loading, error };
};

export const useDeleteSubDivision = () => {
  const client = useApolloClient();
  
  const [deleteSubDivisionMutation, { loading, error }] = useMutation(DELETE_SUBDIVISION_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_SUBDIVISIONS_QUERY]
      });
    }
  });

  const deleteSubDivision = async (subdivisionId: number) => {
    return await deleteSubDivisionMutation({
      variables: { subdivisionId }
    });
  };

  return { deleteSubDivision, loading, error };
};
