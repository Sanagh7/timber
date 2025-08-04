"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import Button from '@/components/Button';
import Card from '@/components/Card';
import Input from '@/components/Input';
import Table from '@/components/Table';
import { PlusIcon, PencilIcon } from "@heroicons/react/24/outline";
import { toast } from 'react-toastify';
import Modal from '@/components/Modal';
import { searchAndFilterItems, SEARCH_CONFIGS } from '@/utils/searchUtils';
import { useDealers, useCreateDealer, useUpdateDealer, useDeleteDealer, type Dealer } from '@/hooks/useDealers';

export default function DealerPage() {
  const { dealers, loading, error, refetch } = useDealers();
  const [createDealer] = useCreateDealer();
  const [updateDealer] = useUpdateDealer();
  const [deleteDealer] = useDeleteDealer();
  
  const [showModal, setShowModal] = useState(false);
  const [editingDealer, setEditingDealer] = useState<Dealer | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState<Partial<Dealer>>({
    dealerName: '',
    email: '',
    contact: '',
    address: '',
    status: 'active',
  });
  const [showAllColumns, setShowAllColumns] = useState(false);
  const [dealerToDelete, setDealerToDelete] = useState<Dealer | null>(null);

  const mainColumns = [
    { key: 'dealerId', label: 'Dealer ID' },
    { key: 'dealerName', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'contact', label: 'Contact' },
    { key: 'actions', label: 'Actions' },
  ];

  const allColumns = [
    { key: 'dealerId', label: 'Dealer ID' },
    { key: 'dealerName', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'contact', label: 'Contact' },
    { key: 'address', label: 'Address' },
    { key: 'status', label: 'Status' },
    { key: 'actions', label: 'Actions' },
  ];

  const filteredDealers = searchAndFilterItems(
    dealers,
    searchTerm,
    SEARCH_CONFIGS.dealers?.searchFields as (keyof Dealer)[] || ['dealerName', 'email', 'contact'],
    {}
  );

  const handleOpenCreate = () => {
    setEditingDealer(null);
    setForm({
      dealerName: '',
      email: '',
      contact: '',
      address: '',
      status: 'active',
    });
    setShowModal(true);
  };

  const handleOpenEdit = (dealer: Dealer) => {
    setEditingDealer(dealer);
    setForm(dealer);
    setShowModal(true);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    try {
      if (editingDealer) {
        await updateDealer({
          variables: {
            dealerId: editingDealer.dealerId,
            input: form
          }
        });
        toast.success('Dealer updated successfully');
      } else {
        await createDealer({
          variables: {
            input: form
          }
        });
        toast.success('Dealer created successfully');
      }
      setShowModal(false);
    } catch (err) {
      toast.error('Failed to save dealer');
    }
  };

  const handleDeleteDealer = (dealer: Dealer) => {
    setDealerToDelete(dealer);
  };

  const confirmDeleteDealer = async () => {
    if (!dealerToDelete) return;
    
    try {
      await deleteDealer({
        variables: {
          dealerId: dealerToDelete.dealerId
        }
      });
      toast.success('Dealer deleted successfully');
    } catch (err) {
      toast.error('Failed to delete dealer');
    }
    setDealerToDelete(null);
  };

  const cancelDeleteDealer = () => {
    setDealerToDelete(null);
  };

  const renderActions = (dealer: Dealer) => (
    <div className="flex gap-2">
      <Button
        variant="secondary"
        onClick={() => handleOpenEdit(dealer)}
        className="p-1"
      >
        <PencilIcon className="w-4 h-4" />
      </Button>
      <Button
        variant="danger"
        onClick={() => handleDeleteDealer(dealer)}
        className="p-1"
      >
        <span className="text-lg font-bold">&times;</span>
      </Button>
    </div>
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-orange-100 to-yellow-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-yellow-900 mb-2">Dealer Management</h1>
            <p className="text-yellow-700">Manage system dealers and their details</p>
          </div>
          <Button
            variant="primary"
            onClick={handleOpenCreate}
            className="flex items-center gap-2"
          >
            <PlusIcon className="w-5 h-5" />
            Create Dealer
          </Button>
        </div>

        <Card className="mb-6 p-4">
          <div className="flex gap-4 items-center">
            <Input
              type="text"
              placeholder="Search dealers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
            <Button variant="secondary">Filter</Button>
          </div>
        </Card>

        <Card className="mb-6">
          <Table
            data={filteredDealers as unknown as Record<string, unknown>[]}
            columns={(showAllColumns ? allColumns : mainColumns).map(col => ({ key: col.key, label: col.label }))}
            actions={(row) => renderActions(row as unknown as Dealer)}
          />
          <div className="flex justify-end mt-2">
            <Button variant="secondary" onClick={() => setShowAllColumns(v => !v)}>
              {showAllColumns ? 'Show Less' : 'View All'}
            </Button>
          </div>
        </Card>

        {/* Delete Confirmation Modal */}
        {dealerToDelete && (
          <Modal open={true} onClose={cancelDeleteDealer} title="Confirm Delete">
            <div className="flex flex-col gap-4">
              <span className="text-black">Are you sure you want to delete dealer <b>{dealerToDelete.dealerName}</b>?</span>
              <div className="flex gap-4 justify-end">
                <Button variant="danger" onClick={confirmDeleteDealer}>OK</Button>
                <Button variant="secondary" onClick={cancelDeleteDealer}>No</Button>
              </div>
            </div>
          </Modal>
        )}

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-auto">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)} />
            <div className="relative bg-white rounded-2xl shadow-2xl border border-yellow-200 w-full max-w-md mx-4 p-6 max-h-[90vh] overflow-y-auto">
              <h2 className="text-2xl font-bold text-yellow-900 mb-6">
                {editingDealer ? 'Edit Dealer' : 'Create New Dealer'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input 
                  label="Name" 
                  name="dealerName" 
                  value={form.dealerName || ''} 
                  onChange={handleChange} 
                  required 
                  placeholder="Enter name" 
                />
                <Input 
                  label="Email" 
                  name="email" 
                  type="email" 
                  value={form.email || ''} 
                  onChange={handleChange} 
                  required 
                  placeholder="Enter email address" 
                />
                <Input 
                  label="Contact" 
                  name="contact" 
                  value={form.contact || ''} 
                  onChange={handleChange} 
                  required 
                  placeholder="Enter contact number" 
                />
                <Input 
                  label="Address" 
                  name="address" 
                  value={form.address || ''} 
                  onChange={handleChange} 
                  required 
                  placeholder="Enter address" 
                />
                <div>
                  <label className="block font-medium mb-1 text-black">Status</label>
                  <select
                    name="status"
                    value={form.status || 'active'}
                    onChange={handleChange}
                    className="w-full border border-black rounded px-3 py-2 text-black bg-white focus:ring-2 focus:ring-yellow-300"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </select>
                </div>
                <div className="flex gap-3 pt-6">
                  <Button type="submit" variant="primary" className="flex-1">
                    {editingDealer ? 'Update Dealer' : 'Create Dealer'}
                  </Button>
                  <Button type="button" variant="secondary" onClick={() => setShowModal(false)} className="flex-1">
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
