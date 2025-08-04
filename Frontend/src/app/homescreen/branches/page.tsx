"use client";
import { useState } from "react";
import Button from '@/components/Button';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Table from '@/components/Table';
import { PlusIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useBranches, useCreateBranch, useUpdateBranch, useDeleteBranch, type Branch } from '@/hooks/useBranches';
import { toast } from 'react-toastify';

export default function BranchesPage() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // GraphQL hooks
  const { branches, loading, error } = useBranches();
  const { createBranch, loading: createLoading } = useCreateBranch();
  const { updateBranch, loading: updateLoading } = useUpdateBranch();
  const { deleteBranch, loading: deleteLoading } = useDeleteBranch();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading branches...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-red-600">Error loading branches: {error.message}</div>
        </div>
      </div>
    );
  }

  const columns = [
    { key: 'branchName', label: 'Branch Name' },
    { key: 'location', label: 'Location' },
    { key: 'manager', label: 'Manager' },
    { key: 'createdAt', label: 'Created' },
    { key: 'actions', label: 'Actions' }
  ];

  const filteredBranches = branches.filter(branch => 
    branch.branchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (branch.location && branch.location.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleCreateBranch = async (formData: { name: string; location?: string; manager?: string }) => {
    try {
      await createBranch({ 
        branchName: formData.name,
        location: formData.location,
        manager: formData.manager 
      });
      setShowCreateForm(false);
      toast.success("Branch created successfully");
    } catch (error) {
      console.error("Error creating branch:", error);
      toast.error("Failed to create branch");
    }
  };

  const handleUpdateBranch = async (formData: { name: string; location?: string; manager?: string }) => {
    if (!editingBranch) return;
    try {
      await updateBranch(editingBranch.branchId, { 
        branchName: formData.name,
        location: formData.location,
        manager: formData.manager 
      });
      setEditingBranch(null);
      toast.success("Branch updated successfully");
    } catch (error) {
      console.error("Error updating branch:", error);
      toast.error("Failed to update branch");
    }
  };

  const handleDeleteBranch = async (branchId: number) => {
    try {
      await deleteBranch(branchId);
      toast.success("Branch deleted successfully");
    } catch (error) {
      console.error('Error deleting branch:', error);
      toast.error("Failed to delete branch");
    }
  };

  const renderActions = (branch: Branch) => (
    <div className="flex gap-2">
      <Button
        variant="secondary"
        onClick={() => setEditingBranch(branch)}
        className="p-1"
        disabled={updateLoading}
      >
        <PencilIcon className="w-4 h-4" />
      </Button>
      <Button
        variant="danger"
        onClick={() => handleDeleteBranch(branch.branchId)}
        className="p-1"
        disabled={deleteLoading}
      >
        <TrashIcon className="w-4 h-4" />
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-orange-100 to-yellow-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-yellow-900 mb-2">Branch Management</h1>
            <p className="text-yellow-700">Manage company branches and locations</p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowCreateForm(true)}
            className="flex items-center gap-2"
            disabled={createLoading}
          >
            <PlusIcon className="w-5 h-5" />
            Create Branch
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="mb-6 p-4">
          <div className="flex gap-4 items-center">
            <Input
              type="text"
              placeholder="Search branches..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button variant="secondary">Filter</Button>
          </div>
        </Card>

        {/* Branches Table */}
        <Card className="mb-6">
          <Table
            data={filteredBranches as unknown as Record<string, unknown>[]}
            columns={columns}
            actions={(row: Record<string, unknown>) => renderActions(row as unknown as Branch)}
          />
        </Card>

        {/* Create/Edit Modal */}
        {(showCreateForm || editingBranch) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => {
              setShowCreateForm(false);
              setEditingBranch(null);
            }} />
            
            <div className="relative bg-white rounded-2xl shadow-2xl border border-yellow-200 w-full max-w-md mx-4 p-6">
              <h2 className="text-2xl font-bold text-yellow-900 mb-6">
                {editingBranch ? 'Edit Branch' : 'Create New Branch'}
              </h2>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = {
                  name: formData.get('name') as string,
                  location: formData.get('location') as string || undefined,
                  manager: formData.get('manager') as string || undefined
                };
                
                if (editingBranch) {
                  handleUpdateBranch(data);
                } else {
                  handleCreateBranch(data);
                }
              }}>
                <div className="space-y-4">
                  <Input
                    label="Branch Name"
                    name="name"
                    defaultValue={editingBranch?.branchName ?? ''}
                    required
                    placeholder="Enter branch name"
                  />
                  <Input
                    label="Location"
                    name="location"
                    defaultValue={editingBranch?.location ?? ''}
                    placeholder="Enter location (optional)"
                  />
                  <Input
                    label="Manager"
                    name="manager"
                    defaultValue={editingBranch?.manager ?? ''}
                    placeholder="Enter manager name (optional)"
                  />
                </div>
                
                <div className="flex gap-3 pt-6">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    className="flex-1"
                    disabled={createLoading || updateLoading}
                  >
                    {editingBranch ? 'Update Branch' : 'Create Branch'}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setShowCreateForm(false);
                      setEditingBranch(null);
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