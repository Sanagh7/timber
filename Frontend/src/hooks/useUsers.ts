import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import { 
  ALL_USERS_QUERY,
  CREATE_USER_MUTATION,
  UPDATE_USER_MUTATION,
  ALL_ROLES_QUERY
} from '@/lib/graphql/queries';

export interface User {
  userId: number;
  fullName: string;
  email: string;
  contact?: string;
  roleId: number;
  status: string;
  gender?: string;
  createdAt?: string;
  role?: {
    roleId: number;
    roleName: string;
  };
}

export const useUsers = () => {
  const { data, loading, error, refetch } = useQuery(ALL_USERS_QUERY);

  return {
    users: data?.allUsers || [],
    loading,
    error,
    refetch
  };
};

export const useCreateUser = () => {
  const client = useApolloClient();
  
  const [createUserMutation, { loading, error }] = useMutation(CREATE_USER_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_USERS_QUERY]
      });
    }
  });

  const createUser = async (input: { 
    fullName: string; 
    email: string; 
    password: string;
    contact: string; 
    roleId: number;
    gender: string;
  }) => {
    return await createUserMutation({
      variables: { input }
    });
  };

  return { createUser, loading, error };
};

export const useUpdateUser = () => {
  const client = useApolloClient();
  
  const [updateUserMutation, { loading, error }] = useMutation(UPDATE_USER_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_USERS_QUERY]
      });
    }
  });

  const updateUser = async (userId: number, input: { 
    fullName?: string; 
    email?: string; 
    contact?: string; 
    roleId?: number; 
    status?: string;
    gender?: string;
  }) => {
    return await updateUserMutation({
      variables: { userId, input }
    });
  };

  return { updateUser, loading, error };
};

// Hook to get all roles for user forms
export const useAllRoles = () => {
  const { data, loading, error } = useQuery(ALL_ROLES_QUERY);

  return {
    roles: data?.roles || [],
    loading,
    error
  };
};
