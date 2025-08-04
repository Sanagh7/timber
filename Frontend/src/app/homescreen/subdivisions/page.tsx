"use client";
import { useState } from "react";
import Button from '@/components/Button';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Select from '@/components/Select';
import Table from '@/components/Table';
import { PlusIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useSubDivisions, useCreateSubDivision, useUpdateSubDivision, useDeleteSubDivision, type SubDivision } from '@/hooks/useSubDivisions';
import { useDivisions } from '@/hooks/useDivisions';
import { toast } from 'react-toastify';
import { searchAndFilterItems, SEARCH_CONFIGS } from '@/utils/searchUtils';

export default function SubDivisionsPage() {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingSubDivision, setEditingSubDivision] = useState<SubDivision | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  // GraphQL hooks
  const { subdivisions, loading, error } = useSubDivisions();
  const { divisions } = useDivisions();
  const { createSubDivision, loading: createLoading } = useCreateSubDivision();
  const { updateSubDivision, loading: updateLoading } = useUpdateSubDivision();
  const { deleteSubDivision, loading: deleteLoading } = useDeleteSubDivision();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading subdivisions...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-red-600">Error loading subdivisions: {error.message}</div>
        </div>
      </div>
    );
  }

  const columns = [
    { key: 'subdivisionName' as keyof SubDivision, label: 'Subdivision Name' },
    { key: 'division' as keyof SubDivision, label: 'Division' },
    { key: 'createdAt' as keyof SubDivision, label: 'Created' },
    { key: 'actions' as keyof SubDivision, label: 'Actions' }
  ];

  const filteredSubDivisions = searchAndFilterItems(
    subdivisions as any[],
    searchTerm,
    ['subdivisionName'] as string[],
    {}
  ) as SubDivision[];

  const handleCreateSubDivision = async (formData: { subdivisionName: string; divisionId: number }) => {
    try {
      await createSubDivision(formData);
      setShowCreateForm(false);
      toast.success('Subdivision created successfully!');
    } catch (error) {
      console.error('Error creating subdivision:', error);
      toast.error('Failed to create subdivision');
    }
  };

  const handleUpdateSubDivision = async (formData: { subdivisionName: string; divisionId: number }) => {
    if (!editingSubDivision) return;
    
    try {
      await updateSubDivision(editingSubDivision.subdivisionId, formData);
      setEditingSubDivision(null);
      setShowCreateForm(false);
      toast.success('Subdivision updated successfully!');
    } catch (error) {
      console.error('Error updating subdivision:', error);
      toast.error('Failed to update subdivision');
    }
  };

  const handleDeleteSubDivision = async (subdivision: SubDivision) => {
    if (!confirm(`Are you sure you want to delete "${subdivision.subdivisionName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteSubDivision(subdivision.subdivisionId);
      toast.success('Subdivision deleted successfully!');
    } catch (error) {
      console.error('Error deleting subdivision:', error);
      toast.error('Failed to delete subdivision');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  const formatSubDivisionForTable = (subdivision: SubDivision) => ({
    ...subdivision,
    division: subdivision.division?.divisionName || 'N/A',
    createdAt: subdivision.createdAt ? formatDate(subdivision.createdAt) : 'N/A',
    actions: (
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setEditingSubDivision(subdivision);
            setShowCreateForm(true);
          }}
          className="p-2"
        >
          <PencilIcon className="h-4 w-4" />
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleDeleteSubDivision(subdivision)}
          className="p-2 text-red-600 hover:text-red-700"
        >
          <TrashIcon className="h-4 w-4" />
        </Button>
      </div>
    ),
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Subdivisions</h1>
            <p className="text-lg text-gray-600">
              Manage your organization subdivisions
            </p>
          </div>
          <Button
            onClick={() => {
              setEditingSubDivision(null);
              setShowCreateForm(true);
            }}
            className="flex items-center gap-2"
          >
            <PlusIcon className="h-5 w-5" />
            Add Subdivision
          </Button>
        </div>

        {/* Search and Filter */}
        <Card className="p-6">
          <div className="flex gap-4 items-center">
            <Input
              type="text"
              placeholder="Search subdivisions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
          </div>
        </Card>

        {/* Subdivisions Table */}
        <Card>
          {(loading || createLoading || updateLoading || deleteLoading) ? (
            <div className="flex items-center justify-center h-32">
              <div className="text-lg">Loading...</div>
            </div>
          ) : (
            <Table
              data={filteredSubDivisions.map(formatSubDivisionForTable)}
              columns={columns}
            />
          )}
        </Card>

        {/* Create/Edit Modal */}
        {showCreateForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">
                {editingSubDivision ? 'Edit Subdivision' : 'Create New Subdivision'}
              </h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const data = { 
                  subdivisionName: formData.get('subdivisionName') as string,
                  divisionId: parseInt(formData.get('divisionId') as string)
                };
                if (editingSubDivision) {
                  handleUpdateSubDivision(data);
                } else {
                  handleCreateSubDivision(data);
                }
              }}>
                <div className="space-y-4">
                  <Input
                    label="Subdivision Name"
                    name="subdivisionName"
                    defaultValue={editingSubDivision?.subdivisionName}
                    required
                    placeholder="Enter subdivision name"
                  />
                  <Select
                    label="Division"
                    name="divisionId"
                    defaultValue={editingSubDivision?.division?.divisionId?.toString()}
                    required
                  >
                    <option value="">Select a division</option>
                    {divisions.map((division) => (
                      <option key={division.divisionId} value={division.divisionId}>
                        {division.divisionName}
                      </option>
                    ))}
                  </Select>
                </div>
                
                <div className="flex gap-3 pt-6">
                  <Button type="submit" variant="primary" className="flex-1">
                    {editingSubDivision ? 'Update Subdivision' : 'Create Subdivision'}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => {
                      setShowCreateForm(false);
                      setEditingSubDivision(null);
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
