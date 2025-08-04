"use client";
import React, { useState } from "react";
import Button from '@/components/Button';
import Card from '@/components/Card';
import Table from '@/components/Table';
import ExpandableData from '@/components/ExpandableData';
import { useLeadLogs, type LeadLog } from '@/hooks/useLeadLogs';

export default function LeadLogsPage() {
  const [selectedLog, setSelectedLog] = useState<LeadLog | null>(null);

  // Add state for modal position
  const [modalPos, setModalPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  // GraphQL hooks
  const { leadLogs, loading, error } = useLeadLogs();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-lg">Loading lead logs...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-red-600">Error loading lead logs: {error.message}</div>
        </div>
      </div>
    );
  }

  // Drag handlers
  function onModalMouseDown(e: React.MouseEvent) {
    setDragging(true);
    setDragStart({ x: e.clientX - modalPos.x, y: e.clientY - modalPos.y });
  }

  React.useEffect(() => {
    if (dragging) {
      function onModalMouseMove(e: MouseEvent) {
        if (dragging && dragStart) {
          setModalPos({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
        }
      }
      function onModalMouseUp() {
        setDragging(false);
        setDragStart(null);
      }
      window.addEventListener('mousemove', onModalMouseMove);
      window.addEventListener('mouseup', onModalMouseUp);
      return () => {
        window.removeEventListener('mousemove', onModalMouseMove);
        window.removeEventListener('mouseup', onModalMouseUp);
      };
    }
  }, [dragging, dragStart]);

  const handleViewLog = (leadLogId: number) => {
    const found = leadLogs.find(l => l.leadLogId === leadLogId);
    setSelectedLog(found || null);
  };

  const columns = [
    { key: 'lead', label: 'Lead Name', render: (value: any, row: any) => row.lead?.name || 'N/A' },
    { key: 'lead', label: 'Contact', render: (value: any, row: any) => row.lead?.contact || 'N/A' },
    { key: 'actionType', label: 'Action Type' },
    { key: 'actionDetails', label: 'Action Details' },
    { key: 'actionDate', label: 'Action Date' },
    { key: 'actions', label: 'Actions' }
  ];

  const renderActions = (log: LeadLog) => (
    <Button
      variant="secondary"
      onClick={() => handleViewLog(log.leadLogId)}
      className="text-xs px-2 py-1"
    >
      View Details
    </Button>
  );

  // Add type guard for nested data
  const hasDataObject = selectedLog && typeof selectedLog.actionDetails === 'string';

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-orange-100 to-yellow-50 p-0 flex">
      <div className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-extrabold text-yellow-900 mb-2">Lead Logs</h1>
              <p className="text-yellow-700">Track all lead activities and changes</p>
            </div>
          </div>

          {/* Lead Logs Table */}
          <Card className="mb-6">
            <Table
              data={leadLogs as unknown as Record<string, unknown>[]}
              columns={columns}
              actions={(row: Record<string, unknown>) => renderActions(row as unknown as LeadLog)}
            />
          </Card>

          {/* Detail Modal */}
          {selectedLog && (
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedLog(null)} />
              
              <div 
                className="relative bg-white rounded-2xl shadow-2xl border border-yellow-200 w-full max-w-2xl mx-4 p-6"
                style={{
                  transform: `translate(${modalPos.x}px, ${modalPos.y}px)`,
                  cursor: dragging ? 'grabbing' : 'grab'
                }}
                onMouseDown={onModalMouseDown}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-yellow-900">Lead Log Details</h2>
                  <Button
                    variant="secondary"
                    onClick={() => setSelectedLog(null)}
                    className="text-sm"
                  >
                    Close
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-700">Lead Information</h3>
                    <p><strong>Name:</strong> {selectedLog.lead?.name || 'N/A'}</p>
                    <p><strong>Contact:</strong> {selectedLog.lead?.contact || 'N/A'}</p>
                    <p><strong>Email:</strong> {selectedLog.lead?.email || 'N/A'}</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-700">Action Details</h3>
                    <p><strong>Action Type:</strong> {selectedLog.actionType}</p>
                    <p><strong>Action Date:</strong> {new Date(selectedLog.actionDate).toLocaleString()}</p>
                    <p><strong>Created At:</strong> {selectedLog.createdAt ? new Date(selectedLog.createdAt).toLocaleString() : 'N/A'}</p>
                  </div>
                  
                  {selectedLog.actionDetails && (
                    <div>
                      <h3 className="font-semibold text-gray-700">Action Details</h3>
                      <ExpandableData data={selectedLog.actionDetails} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}