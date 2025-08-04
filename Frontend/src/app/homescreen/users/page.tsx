"use client";
import { useState, useEffect, useCallback } from "react";
import Button from '@/components/Button';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Table from '@/components/Table';
import { PlusIcon, PencilIcon } from "@heroicons/react/24/outline";
import { useUsers, useCreateUser, useUpdateUser, useAllRoles, type User } from '@/hooks/useUsers';
import { useDealers } from '@/hooks/useDealers';
import { toast } from 'react-hot-toast';
import { searchAndFilterItems } from '@/utils/searchUtils';

export default function UsersPage() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [roles, setRoles] = useState<Role[]>([]);
  const [showPassword, setShowPassword] = useState(false);
  const [dealers, setDealers] = useState<Pick<Dealer, 'dealer_id' | 'name'>[]>([]);

  // GraphQL hooks
  const { users, loading, error } = useUsers();
  const { createUser, loading: createLoading } = useCreateUser();
  const { updateUser, loading: updateLoading } = useUpdateUser();
  const { roles: allRoles } = useAllRoles();

  useEffect(() => {
    // Fetch roles and dealers on mount
    const fetchRolesAndDealers = async () => {
      try {
        // Fetch roles
        const rolesData = await allRoles();
        const rolesArr = Array.isArray(rolesData.data) ? rolesData.data : [];
        setRoles(rolesArr);

        // Use dealers from GraphQL hook
        setDealers([]);
      } catch (error) {
        console.error("Error fetching roles or dealers:", error);
        toast.error('Failed to fetch roles or dealers');
      }
    };

    fetchRolesAndDealers();
  }, [allRoles]);

  const columns = [
    { key: 'fullName', label: 'Full Name' },
    { key: 'email', label: 'Email' },
    { key: 'contact', label: 'Contact' },
    { key: 'role', label: 'Role', render: (value: any, row: any) => row.role?.roleName || 'N/A' },
    { key: 'status', label: 'Status' },
    { key: 'actions', label: 'Actions' }
  ];

  const filteredUsers = searchAndFilterItems(
    users as unknown as Record<string, unknown>[],
    searchTerm,
    ['fullName', 'email'] as (keyof User)[],
    {}
  );

  const handleCreateUser = async (formData: { 
    fullName: string; 
    email: string; 
    password: string;
    contact: string; 
    roleId: number;
    gender: string;
  }) => {
    try {
      await createUser(formData);
      setShowCreateForm(false);
      toast.success("User created successfully");
    } catch (error) {
      console.error("Error creating user:", error);
      toast.error("Failed to create user");
    }
  };

  const handleUpdateUser = async (formData: { 
    fullName?: string; 
    email?: string; 
    contact?: string; 
    roleId?: number; 
    status?: string;
    gender?: string;
  }) => {
    if (!editingUser) return;
    try {
      await updateUser(editingUser.userId, formData);
      setEditingUser(null);
      toast.success("User updated successfully");
    } catch (error) {
      console.error("Error updating user:", error);
      toast.error("Failed to update user");
    }
  };

  const renderActions = (user: User) => (
    <div className="flex gap-2">
      <Button
        variant="secondary"
        onClick={() => setEditingUser(user)}
        className="p-1"
        disabled={updateLoading}
      >
        <PencilIcon className="w-4 h-4" />
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-orange-100 to-yellow-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-yellow-900 mb-2">User Management</h1>
            <p className="text-yellow-700">Manage system users and their roles</p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2"
            disabled={createLoading}
          >
            <PlusIcon className="w-5 h-5" />
            Create User
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6 p-4">
          <div className="flex gap-4 items-center">
            <Input
              type="text"
              placeholder="Search users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button variant="secondary">Filter</Button>
          </div>
        </Card>

        {/* Users Table */}
        <Card className="mb-6">
          <Table
            data={filteredUsers as unknown as Record<string, unknown>[]}
            columns={columns}
            actions={(row: Record<string, unknown>) => renderActions(row as unknown as User)}
          />
        </Card>

        {/* Create/Edit Modal */}
        {(showCreateForm || editingUser) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => {
              setShowCreateForm(false);
              setEditingUser(null);
            }} />
            
            <div className="relative bg-white rounded-2xl shadow-2xl border border-yellow-200 w-full max-w-md mx-4 p-6">
              <h2 className="text-2xl font-bold text-yellow-900 mb-6">
                {editingUser ? 'Edit User' : 'Create New User'}
              </h2>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                
                if (editingUser) {
                  const data = {
                    fullName: formData.get('fullName') as string,
                    email: formData.get('email') as string,
                    contact: formData.get('contact') as string || undefined,
                    roleId: parseInt(formData.get('roleId') as string),
                    status: formData.get('status') as string,
                    gender: formData.get('gender') as string || undefined
                  };
                  handleUpdateUser(data);
                } else {
                  const data = {
                    fullName: formData.get('fullName') as string,
                    email: formData.get('email') as string,
                    password: formData.get('password') as string,
                    contact: formData.get('contact') as string,
                    roleId: parseInt(formData.get('roleId') as string),
                    gender: formData.get('gender') as string
                  };
                  handleCreateUser(data);
                }
              }}>
                <div className="space-y-4">
                  <Input
                    label="Full Name"
                    name="fullName"
                    defaultValue={editingUser?.fullName ?? ''}
                    required
                    placeholder="Enter full name"
                  />
                  <Input
                    label="Email"
                    name="email"
                    type="email"
                    defaultValue={editingUser?.email ?? ''}
                    required
                    placeholder="Enter email address"
                  />
                  {!editingUser && (
                    <Input
                      label="Password"
                      name="password"
                      type="password"
                      required
                      placeholder="Enter password"
                    />
                  )}
                  <Input
                    label="Contact"
                    name="contact"
                    defaultValue={editingUser?.contact ?? ''}
                    placeholder="Enter contact number"
                    required
                  />
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Gender <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="gender"
                      defaultValue={editingUser?.gender ?? ''}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    >
                      <option value="">Select Gender</option>
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Role
                    </label>
                    <select
                      name="roleId"
                      defaultValue={editingUser?.roleId?.toString() ?? ''}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                    >
                      <option value="">Select Role</option>
                      {roles.map((role) => (
                        <option key={role.roleId} value={role.roleId}>
                          {role.roleName}
                        </option>
                      ))}
                    </select>
                  </div>
                  {editingUser && (
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Status
                      </label>
                      <select
                        name="status"
                        defaultValue={editingUser?.status ?? 'active'}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>
                    </div>
                  )}
                </div>
                
                <div className="flex gap-3 pt-6">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    className="flex-1"
                    disabled={createLoading || updateLoading}
                  >
                    {editingUser ? 'Update User' : 'Create User'}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setShowCreateForm(false);
                      setEditingUser(null);
                    }}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}