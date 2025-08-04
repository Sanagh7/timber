import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import { 
  ALL_DEALERS_QUERY, 
  CREATE_DEALER_MUTATION, 
  UPDATE_DEALER_MUTATION, 
  DELETE_DEALER_MUTATION 
} from '@/lib/graphql/queries';

export interface Dealer {
  dealerId: number;
  dealerName: string;
  contact?: string;
  email?: string;
  address?: string;
  status?: string;
  createdAt?: string;
}

export const useDealers = () => {
  const { data, loading, error, refetch } = useQuery(ALL_DEALERS_QUERY);

  return {
    dealers: data?.dealers || [],
    loading,
    error,
    refetch
  };
};

export const useCreateDealer = () => {
  const client = useApolloClient();
  
  const [createDealerMutation, { loading, error }] = useMutation(CREATE_DEALER_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_DEALERS_QUERY]
      });
    }
  });

  const createDealer = async (input: { dealerName: string; contact?: string; email?: string; address?: string; status?: string }) => {
    return await createDealerMutation({
      variables: { input }
    });
  };

  return { createDealer, loading, error };
};

export const useUpdateDealer = () => {
  const client = useApolloClient();
  
  const [updateDealerMutation, { loading, error }] = useMutation(UPDATE_DEALER_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_DEALERS_QUERY]
      });
    }
  });

  const updateDealer = async (dealerId: number, input: { dealerName?: string; contact?: string; email?: string; address?: string; status?: string }) => {
    return await updateDealerMutation({
      variables: { dealerId, input }
    });
  };

  return { updateDealer, loading, error };
};

export const useDeleteDealer = () => {
  const client = useApolloClient();
  
  const [deleteDealerMutation, { loading, error }] = useMutation(DELETE_DEALER_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_DEALERS_QUERY]
      });
    }
  });

  const deleteDealer = async (dealerId: number) => {
    return await deleteDealerMutation({
      variables: { dealerId }
    });
  };

  return { deleteDealer, loading, error };
};
