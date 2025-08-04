"use client";

import { PlusIcon, FunnelIcon } from "@heroicons/react/24/outline";
import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import Button from '@/components/Button';
import Input from '@/components/Input';
import Select from '@/components/Select';
import Card from '@/components/Card';
import Avatar from '@/components/Avatar';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorBoundary from '@/components/ErrorBoundary';
import { useSearchParams } from 'next/navigation';
import { searchAndFilterItems, SEARCH_CONFIGS } from '@/utils/searchUtils';
import AddLeadPanel from '@/components/AddLeadPanel';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/hooks/useAuth';
import { 
  useLeads, 
  useRawLeads, 
  useCustomerLeads, 
  useLeadsByUser, 
  useCreateLead, 
  useUpdateLead, 
  useDeleteLead,
  transformLeadData,
  Lead,
  LeadInput 
} from '@/hooks/useLeads';

type LeadForm = {
  lead_id?: number;
  name: string;
  contact: string;
  address: string;
  email: string;
  gender: string;
  city: string;
  landmark: string;
  lead_type: string;
  source: string;
  category: string;
  pan_vat: string;
  company_name: string;
  branch: string;
  tentetive_visit_date: string;
  tentetive_purchase_date: string;
  division_id?: number;
  subdivision_id?: number;
  assign_to: string | null;
  created_at: string;
  updated_at: string;
  is_customer?: boolean;
  remarks: string;
  created_by?: string;
  user_id?: number;
};

function LeadsPageContent() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const selectedType = searchParams.get('type');
  
  // State management
  const [leads, setLeads] = useState<LeadForm[]>([]);
  const [selectedLead, setSelectedLead] = useState<LeadForm | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filter state
  const [filters, setFilters] = useState<{
    name: string;
    contact: string;
    city: string;
    address: string;
    email: string;
    gender: string;
    landmark: string;
    category: string;
    pan_vat: string;
    company_name: string;
    lead_type: string;
    branch: string;
    tentetive_purchase_date: string;
    tentetive_visit_date: string;
    assign_to: string;
    created_at: string;
    is_customer: string;
    subdivision_id: string;
    division_id: string;
    source: string;
  }>({
    name: '',
    contact: '',
    city: '',
    address: '',
    email: '',
    gender: '',
    landmark: '',
    category: '',
    pan_vat: '',
    company_name: '',
    lead_type: '',
    branch: '',
    tentetive_purchase_date: '',
    tentetive_visit_date: '',
    assign_to: '',
    created_at: '',
    is_customer: '',
    subdivision_id: '',
    division_id: '',
    source: '',
  });

  // GraphQL hooks based on selectedType and user role
  const isAdmin = user?.role?.roleName?.toLowerCase() === 'admin';
  
  // Choose which query to use based on type and user role
  const {
    data: allLeadsData,
    loading: allLeadsLoading,
    error: allLeadsError,
    refetch: refetchAllLeads
  } = useLeads({}, undefined, undefined, {
    skip: selectedType !== null || !isAdmin
  });

  const {
    data: rawLeadsData,
    loading: rawLeadsLoading,
    error: rawLeadsError,
    refetch: refetchRawLeads
  } = useRawLeads(undefined, undefined, {
    skip: selectedType !== 'Raw Data'
  });

  const {
    data: customerLeadsData,
    loading: customerLeadsLoading,
    error: customerLeadsError,
    refetch: refetchCustomerLeads
  } = useCustomerLeads(undefined, undefined, {
    skip: selectedType !== 'customers'
  });

  const {
    data: userLeadsData,
    loading: userLeadsLoading,
    error: userLeadsError,
    refetch: refetchUserLeads
  } = useLeadsByUser(user?.userId, undefined, undefined, {
    skip: isAdmin || selectedType !== null
  });

  // Mutations
  const [createLead] = useCreateLead();
  const [updateLeadMutation] = useUpdateLead();
  const [deleteLead] = useDeleteLead();

  // Transform GraphQL data to component format
  useEffect(() => {
    let graphQLData;
    
    if (selectedType === 'Raw Data' && rawLeadsData) {
      graphQLData = rawLeadsData.rawLeads.edges;
    } else if (selectedType === 'customers' && customerLeadsData) {
      graphQLData = customerLeadsData.customers.edges;
    } else if (!selectedType && isAdmin && allLeadsData) {
      graphQLData = allLeadsData.leads.edges;
    } else if (!selectedType && !isAdmin && userLeadsData) {
      graphQLData = userLeadsData.leadsByUser.edges;
    }

    if (graphQLData) {
      const transformedLeads = transformLeadData(graphQLData);
      setLeads(transformedLeads.map(lead => ({
        lead_id: lead.leadId,
        name: lead.name || '',
        contact: lead.contact || '',
        address: lead.address || '',
        email: lead.email || '',
        gender: lead.gender || '',
        city: lead.city || '',
        landmark: lead.landmark || '',
        lead_type: lead.leadType || '',
        source: lead.source || '',
        category: lead.category || '',
        pan_vat: lead.panVat || '',
        company_name: lead.companyName || '',
        branch: lead.branch || '',
        tentetive_visit_date: lead.tentetiveVisitDate || '',
        tentetive_purchase_date: lead.tentetivePurchaseDate || '',
        division_id: lead.divisionId,
        subdivision_id: lead.subdivisionId,
        assign_to: lead.assignTo || null,
        created_at: lead.createdAt || '',
        updated_at: lead.updatedAt || '',
        is_customer: lead.isCustomer || false,
        remarks: lead.remarks || '',
        created_by: lead.createdBy || '',
      })));
    }
  }, [rawLeadsData, customerLeadsData, allLeadsData, userLeadsData, selectedType, isAdmin]);

  // Handle errors
  const currentError = allLeadsError || rawLeadsError || customerLeadsError || userLeadsError;
  useEffect(() => {
    if (currentError) {
      setError(currentError.message);
      toast.error('Failed to load leads: ' + currentError.message);
    }
  }, [currentError]);

  // Loading state
  const loading = allLeadsLoading || rawLeadsLoading || customerLeadsLoading || userLeadsLoading;

  // Handle adding new lead
  const handleAddLead = async (newLead: LeadForm) => {
    try {
      const leadInput: LeadInput = {
        name: newLead.name,
        contact: newLead.contact,
        address: newLead.address,
        email: newLead.email,
        gender: newLead.gender,
        city: newLead.city,
        landmark: newLead.landmark,
        leadType: newLead.lead_type,
        source: newLead.source,
        category: newLead.category,
        panVat: newLead.pan_vat,
        companyName: newLead.company_name,
        branch: newLead.branch,
        tentetiveVisitDate: newLead.tentetive_visit_date,
        tentetivePurchaseDate: newLead.tentetive_purchase_date,
        divisionId: newLead.division_id,
        subdivisionId: newLead.subdivision_id,
        assignTo: newLead.assign_to,
        isCustomer: newLead.is_customer,
        remarks: newLead.remarks,
      };

      await createLead({ variables: { input: leadInput } });
      toast.success('Lead added successfully!');
      setShowAddPanel(false);
      
      // Refetch appropriate query
      if (selectedType === 'Raw Data') {
        refetchRawLeads();
      } else if (selectedType === 'customers') {
        refetchCustomerLeads();
      } else if (isAdmin) {
        refetchAllLeads();
      } else {
        refetchUserLeads();
      }
    } catch (error) {
      console.error('Error adding lead:', error);
      toast.error('Failed to add lead');
    }
  };

  // Handle updating lead
  const handleUpdateLead = async (updatedLead: LeadForm) => {
    if (!updatedLead.lead_id) return;

    try {
      const leadInput: LeadInput = {
        name: updatedLead.name,
        contact: updatedLead.contact,
        address: updatedLead.address,
        email: updatedLead.email,
        gender: updatedLead.gender,
        city: updatedLead.city,
        landmark: updatedLead.landmark,
        leadType: updatedLead.lead_type,
        source: updatedLead.source,
        category: updatedLead.category,
        panVat: updatedLead.pan_vat,
        companyName: updatedLead.company_name,
        branch: updatedLead.branch,
        tentetiveVisitDate: updatedLead.tentetive_visit_date,
        tentetivePurchaseDate: updatedLead.tentetive_purchase_date,
        divisionId: updatedLead.division_id,
        subdivisionId: updatedLead.subdivision_id,
        assignTo: updatedLead.assign_to,
        isCustomer: updatedLead.is_customer,
        remarks: updatedLead.remarks,
      };

      await updateLeadMutation({ 
        variables: { 
          leadId: updatedLead.lead_id, 
          input: leadInput 
        } 
      });
      
      toast.success('Lead updated successfully!');
      setIsEditing(false);
      setSelectedLead(null);
      
      // Refetch appropriate query
      if (selectedType === 'Raw Data') {
        refetchRawLeads();
      } else if (selectedType === 'customers') {
        refetchCustomerLeads();
      } else if (isAdmin) {
        refetchAllLeads();
      } else {
        refetchUserLeads();
      }
    } catch (error) {
      console.error('Error updating lead:', error);
      toast.error('Failed to update lead');
    }
  };

  // Apply search and filtering
  const filteredLeads = searchAndFilterItems(
    leads,
    search,
    SEARCH_CONFIGS.leads.searchFields as (keyof LeadForm)[],
    filters
  );

  // Pagination
  const [page, setPage] = useState(1);
  const leadsPerPage = 10;
  const totalPages = Math.ceil(filteredLeads.length / leadsPerPage);
  const paginatedLeads = filteredLeads.slice(
    (page - 1) * leadsPerPage,
    page * leadsPerPage
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="p-6 bg-gradient-to-br from-yellow-50 via-orange-50 to-yellow-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {selectedType ? `${selectedType} Leads` : 'All Leads'}
            </h1>
            <p className="text-gray-600">
              {filteredLeads.length} leads found
            </p>
          </div>
          
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <FunnelIcon className="w-4 h-4" />
              Filters
            </Button>
            <Button
              onClick={() => setShowAddPanel(true)}
              className="flex items-center gap-2"
            >
              <PlusIcon className="w-4 h-4" />
              Add Lead
            </Button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Search Bar */}
        <div className="mb-6">
          <Input
            type="text"
            placeholder="Search leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md"
          />
        </div>

        {/* Filters */}
        {showFilters && (
          <Card className="mb-6 p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
              <Input
                placeholder="Name"
                value={filters.name}
                onChange={(e) => setFilters({ ...filters, name: e.target.value })}
              />
              <Input
                placeholder="Contact"
                value={filters.contact}
                onChange={(e) => setFilters({ ...filters, contact: e.target.value })}
              />
              <Input
                placeholder="Email"
                value={filters.email}
                onChange={(e) => setFilters({ ...filters, email: e.target.value })}
              />
              <Select
                value={filters.lead_type}
                onChange={(e) => setFilters({ ...filters, lead_type: e.target.value })}
              >
                <option value="">All Lead Types</option>
                <option value="Raw Data">Raw Data</option>
                <option value="Before Visit">Before Visit</option>
                <option value="After Visit">After Visit</option>
                <option value="Complete">Complete</option>
              </Select>
            </div>
            <div className="flex justify-end mt-4">
              <Button
                variant="secondary"
                onClick={() => setFilters({
                  name: '', contact: '', city: '', address: '', email: '', gender: '',
                  landmark: '', category: '', pan_vat: '', company_name: '', lead_type: '',
                  branch: '', tentetive_purchase_date: '', tentetive_visit_date: '',
                  assign_to: '', created_at: '', is_customer: '', subdivision_id: '',
                  division_id: '', source: ''
                })}
              >
                Reset Filters
              </Button>
            </div>
          </Card>
        )}

        {/* Leads Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Lead
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Source
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedLeads.map((lead) => (
                  <tr key={lead.lead_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Avatar name={lead.name} size="sm" />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {lead.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {lead.company_name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {lead.contact}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {lead.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {lead.lead_type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {lead.source}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setSelectedLead(lead);
                          setIsEditing(true);
                        }}
                      >
                        Edit
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-6 py-3 flex items-center justify-between border-t border-gray-200">
              <div className="flex-1 flex justify-between sm:hidden">
                <Button
                  variant="secondary"
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    Showing{" "}
                    <span className="font-medium">{(page - 1) * leadsPerPage + 1}</span>
                    {" "}to{" "}
                    <span className="font-medium">
                      {Math.min(page * leadsPerPage, filteredLeads.length)}
                    </span>
                    {" "}of{" "}
                    <span className="font-medium">{filteredLeads.length}</span>
                    {" "}results
                  </p>
                </div>
                <div className="flex space-x-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <Button
                      key={pageNum}
                      variant={pageNum === page ? "primary" : "secondary"}
                      size="sm"
                      onClick={() => setPage(pageNum)}
                    >
                      {pageNum}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Card>

        {/* Add Lead Panel */}
        {showAddPanel && (
          <AddLeadPanel
            onClose={() => setShowAddPanel(false)}
            onSave={handleAddLead}
            users={[]}
            divisions={[]}
            subdivisions={[]}
            branchOptions={[]}
          />
        )}

        {/* Edit Lead Modal */}
        {isEditing && selectedLead && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">Edit Lead</h2>
              <AddLeadPanel
                onClose={() => {
                  setIsEditing(false);
                  setSelectedLead(null);
                }}
                onSave={handleUpdateLead}
                initialData={selectedLead}
                users={[]}
                divisions={[]}
                subdivisions={[]}
                branchOptions={[]}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function LeadsPage() {
  return (
    <ProtectedRoute>
      <ErrorBoundary>
        <LeadsPageContent />
      </ErrorBoundary>
    </ProtectedRoute>
  );
}
