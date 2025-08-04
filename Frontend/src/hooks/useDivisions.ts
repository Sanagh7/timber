import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import { 
  ALL_DIVISIONS_QUERY, 
  CREATE_DIVISION_MUTATION, 
  UPDATE_DIVISION_MUTATION, 
  DELETE_DIVISION_MUTATION 
} from '@/lib/graphql/queries';

export interface Division {
  divisionId: number;
  name: string; // Changed from divisionName to match GraphQL schema
  createdAt?: string;
}

export const useDivisions = () => {
  const { data, loading, error, refetch } = useQuery(ALL_DIVISIONS_QUERY);

  return {
    divisions: data?.allDivisions || [],
    loading,
    error,
    refetch
  };
};

export const useCreateDivision = () => {
  const client = useApolloClient();
  
  const [createDivisionMutation, { loading, error }] = useMutation(CREATE_DIVISION_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_DIVISIONS_QUERY]
      });
    }
  });

  const createDivision = async (input: { divisionName: string; description?: string; manager?: string }) => {
    return await createDivisionMutation({
      variables: { input }
    });
  };

  return { createDivision, loading, error };
};

export const useUpdateDivision = () => {
  const client = useApolloClient();
  
  const [updateDivisionMutation, { loading, error }] = useMutation(UPDATE_DIVISION_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_DIVISIONS_QUERY]
      });
    }
  });

  const updateDivision = async (divisionId: number, input: { divisionName?: string; description?: string; manager?: string }) => {
    return await updateDivisionMutation({
      variables: { divisionId, input }
    });
  };

  return { updateDivision, loading, error };
};

export const useDeleteDivision = () => {
  const client = useApolloClient();
  
  const [deleteDivisionMutation, { loading, error }] = useMutation(DELETE_DIVISION_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_DIVISIONS_QUERY]
      });
    }
  });

  const deleteDivision = async (divisionId: number) => {
    return await deleteDivisionMutation({
      variables: { divisionId }
    });
  };

  return { deleteDivision, loading, error };
};
