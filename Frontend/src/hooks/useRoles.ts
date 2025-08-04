import { useQuery, useMutation, useApolloClient } from '@apollo/client';
import { 
  ALL_ROLES_QUERY, 
  CREATE_ROLE_MUTATION, 
  UPDATE_ROLE_MUTATION, 
  DELETE_ROLE_MUTATION 
} from '@/lib/graphql/queries';

export interface Role {
  roleId: number;
  roleName: string;
  description?: string;
  createdAt?: string;
}

export const useRoles = () => {
  const { data, loading, error, refetch } = useQuery(ALL_ROLES_QUERY);

  return {
    roles: data?.roles || [],
    loading,
    error,
    refetch
  };
};

export const useCreateRole = () => {
  const client = useApolloClient();
  
  const [createRoleMutation, { loading, error }] = useMutation(CREATE_ROLE_MUTATION, {
    onCompleted: () => {
      // Refetch roles after creating
      client.refetchQueries({
        include: [ALL_ROLES_QUERY]
      });
    }
  });

  const createRole = async (input: { roleName: string; description?: string }) => {
    return await createRoleMutation({
      variables: { input }
    });
  };

  return { createRole, loading, error };
};

export const useUpdateRole = () => {
  const client = useApolloClient();
  
  const [updateRoleMutation, { loading, error }] = useMutation(UPDATE_ROLE_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_ROLES_QUERY]
      });
    }
  });

  const updateRole = async (roleId: number, input: { roleName?: string; description?: string }) => {
    return await updateRoleMutation({
      variables: { roleId, input }
    });
  };

  return { updateRole, loading, error };
};

export const useDeleteRole = () => {
  const client = useApolloClient();
  
  const [deleteRoleMutation, { loading, error }] = useMutation(DELETE_ROLE_MUTATION, {
    onCompleted: () => {
      client.refetchQueries({
        include: [ALL_ROLES_QUERY]
      });
    }
  });

  const deleteRole = async (roleId: number) => {
    return await deleteRoleMutation({
      variables: { roleId }
    });
  };

  return { deleteRole, loading, error };
};
