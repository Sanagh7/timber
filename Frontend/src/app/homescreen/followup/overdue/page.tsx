"use client";
import { useState, useCallback } from "react";
import React from "react";
import Button from '@/components/Button';
import Input from '@/components/Input';
import Card from '@/components/Card';
import Table from '@/components/Table';
import { 
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  ArrowPathIcon,
  DocumentArrowDownIcon,
  UserIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import QuickFollowupDrawer from '@/components/QuickFollowupDrawer';
import { useUserOverdueFollowups, type Followup as GraphQLFollowup } from '@/hooks/useFollowups';
import { type Followup as RestFollowup } from '@/api/followups';
import { useAuth } from '@/hooks/useAuth';

// Type for a followup row in the table (flattened followup + lead info)
type FollowupTableRow = RestFollowup & { 
  lead_name?: string; 
  contact?: string;
};

// Conversion function from GraphQL Followup to REST API Followup
const convertGraphQLToRestFollowup = (gqlFollowup: GraphQLFollowup): RestFollowup => {
  return {
    id: gqlFollowup.followupId,
    followup_id: gqlFollowup.followupId,
    lead_id: gqlFollowup.leadId,
    followup_date: gqlFollowup.followupDate,
    followup_remarks: gqlFollowup.followupRemarks || '',
    followup_type: gqlFollowup.followupType,
    notes: gqlFollowup.notes || '',
    status: gqlFollowup.status,
    created_at: gqlFollowup.createdAt || new Date().toISOString(),
    // Add lead information if available
    name: gqlFollowup.lead?.name || '',
    contact: gqlFollowup.lead?.contact || '',
    email: gqlFollowup.lead?.email || '',
  } as RestFollowup;
};

export default function OverdueFollowupsPage() {
  const { user } = useAuth();
  const userId = user?.userId || 0;
  
  // Use GraphQL hook for overdue followups
  const { followups, loading, error, refetch } = useUserOverdueFollowups(userId);
  
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<RestFollowup | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Transform GraphQL followups to REST API format and include lead name for display
  const tableFollowups: FollowupTableRow[] = followups.map((followup: GraphQLFollowup) => {
    const restFollowup = convertGraphQLToRestFollowup(followup);
    return {
      ...restFollowup,
      lead_name: followup.lead?.name || 'Unknown Lead',
      contact: followup.lead?.contact || 'N/A'
    };
  });

  // Apply search filtering
  const filteredLeads = tableFollowups.filter(followup => {
    const searchLower = search.toLowerCase();
    return (
      followup.lead_name?.toLowerCase().includes(searchLower) ||
      followup.contact?.toLowerCase().includes(searchLower) ||
      followup.followup_remarks?.toLowerCase().includes(searchLower) ||
      followup.notes?.toLowerCase().includes(searchLower)
    );
  });

  const loadFollowups = useCallback(async () => {
    // Use the refetch function from the GraphQL hook to reload data
    await refetch();
  }, [refetch]);

  const columns = [
    { key: 'lead_name', label: 'Lead Name' },
    { key: 'contact', label: 'Contact' },
    { key: 'followup_date', label: 'Overdue Date' },
    { key: 'followup_type', label: 'Type' },
    { key: 'status', label: 'Status' },
    { key: 'followup_remarks', label: 'Remarks' },
  ];

  // Calculate summary statistics
  const stats = React.useMemo(() => {
    const criticalOverdue = filteredLeads.filter(followup => {
      const followupDate = followup.followup_date;
      if (!followupDate) return false;
      const daysOverdue = Math.floor((new Date().getTime() - new Date(followupDate).getTime()) / (1000 * 60 * 60 * 24));
      return daysOverdue > 7;
    }).length;
    
    const needsAttention = filteredLeads.filter(followup => {
      const followupDate = followup.followup_date;
      if (!followupDate) return false;
      const daysOverdue = Math.floor((new Date().getTime() - new Date(followupDate).getTime()) / (1000 * 60 * 60 * 24));
      return daysOverdue <= 7 && daysOverdue > 3;
    }).length;
    
    const totalOverdue = filteredLeads.length;
    
    return {
      total: totalOverdue,
      critical: criticalOverdue,
      needsAttention: needsAttention
    };
  }, [filteredLeads]);

  const handleRefresh = async () => {
    console.log('Manual refresh triggered');
    await loadFollowups();
  };

  const handleExport = async () => {
    toast.info('Export functionality coming soon!');
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-100 via-red-50 to-orange-50 p-6">
        <div className="max-w-7xl mx-auto">
          <Card className="text-center py-12">
            <ExclamationTriangleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-red-800 mb-2">Error Loading Followups</h3>
            <p className="text-gray-600 mb-6">{error.message}</p>
            <Button variant="primary" onClick={() => window.location.reload()}>
              Try Again
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-100 via-red-50 to-orange-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <ExclamationTriangleIcon className="w-8 h-8 text-red-600" />
            <h1 className="text-3xl font-bold text-red-900">Overdue Followups</h1>
          </div>
          <p className="text-red-700 text-lg">Manage and track overdue followups that require immediate attention</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-red-500 to-red-600 text-white shadow-2xl rounded-2xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xl font-bold mb-2">Critical</div>
                <div className="text-sm opacity-90">More than 7 days overdue</div>
                <div className="text-3xl font-extrabold mt-3">{stats.critical}</div>
              </div>
              <ClockIcon className="w-12 h-12 opacity-80" />
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-yellow-500 to-yellow-600 text-white shadow-2xl rounded-2xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xl font-bold mb-2">Needs Attention</div>
                <div className="text-sm opacity-90">3-7 days overdue</div>
                <div className="text-3xl font-extrabold mt-3">{stats.needsAttention}</div>
              </div>
              <UserIcon className="w-12 h-12 opacity-80" />
            </div>
          </Card>
          
          <Card className="p-6 bg-gradient-to-br from-red-700 to-red-800 text-white shadow-2xl rounded-2xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xl font-bold mb-2">Total</div>
                <div className="text-sm opacity-90">All overdue followups</div>
                <div className="text-3xl font-extrabold mt-3">{stats.total}</div>
              </div>
              <ExclamationTriangleIcon className="w-12 h-12 opacity-80" />
            </div>
          </Card>
        </div>

        {/* Quick Actions Bar */}
        <Card className="mb-8 p-6 bg-white/90 border border-red-100 shadow-xl rounded-2xl">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="relative flex-1 max-w-md">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input 
                  type="text" 
                  placeholder="Search overdue followups..." 
                  value={search} 
                  onChange={e => setSearch(e.target.value)} 
                  className="pl-10 pr-4 py-3 rounded-xl border border-red-200 text-base focus:ring-2 focus:ring-red-400 bg-red-50"
                />
              </div>
            </div>
            
            <div className="flex items-center gap-3 flex-wrap">
              <Button 
                variant="secondary" 
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 rounded-xl shadow border border-red-200 hover:bg-red-300"
              >
                <DocumentArrowDownIcon className="w-5 h-5" />
                Export
              </Button>
              
              <Button 
                variant="secondary" 
                onClick={handleRefresh}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 rounded-xl shadow border border-red-200 hover:bg-red-300"
              >
                <ArrowPathIcon className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Loading...' : 'Refresh'}
              </Button>
            </div>
          </div>
        </Card>
        
        {/* Loading State */}
        {loading && (
          <Card className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mb-4"></div>
            <p className="text-red-700 font-medium text-lg">Loading overdue followups...</p>
          </Card>
        )}

        {/* Table Section */}
        {!loading && (
          <Card className="overflow-hidden rounded-2xl shadow-2xl border border-red-100 bg-white/90">
            <div className="p-6 border-b border-red-100 bg-red-50">
              <h2 className="text-xl font-bold text-red-900 flex items-center gap-2">
                <ExclamationTriangleIcon className="w-6 h-6" />
                Overdue Followups List
              </h2>
              <p className="text-red-700 mt-1">
                Showing {filteredLeads.length} of {tableFollowups.length} overdue followups
              </p>
            </div>
            
            <Table 
              columns={columns} 
              data={filteredLeads as unknown as Record<string, unknown>[]} 
              actions={(row: Record<string, unknown>) => (
                <Button 
                  variant="primary" 
                  className="rounded-xl px-4 py-2 shadow-lg" 
                  onClick={() => { 
                    setSelectedLead(row as unknown as RestFollowup); 
                    setDrawerOpen(true); 
                  }}
                >
                  View Details
                </Button>
              )} 
            />
          </Card>
        )}

        {/* Quick Followup Drawer */}
        <QuickFollowupDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          followup={selectedLead}
          onUpdate={async (updated: RestFollowup) => {
            setSelectedLead(updated);
            
            // Check if the followup was marked as completed
            const isCompleted = updated.status === 'completed';
            
            console.log('Followup update - isCompleted:', isCompleted, 'updated:', updated);
            
            if (isCompleted) {
              setDrawerOpen(false);
              toast.success('Followup completed and removed from overdue list!');
              
              // Refresh data to get updated server-side information
              setTimeout(async () => {
                try {
                  console.log('Refreshing data after completion...');
                  await loadFollowups();
                } catch (error) {
                  console.warn('Failed to refresh data after completion:', error);
                }
              }, 1000);
            }
          }}
        />
      </div>
    </div>
  );
}