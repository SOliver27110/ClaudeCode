'use client';

import { useState } from 'react';
import { mockApplications } from '@/data/mockData';
import ApplicationCard from './components/ApplicationCard';
import ApplicationDetails from './components/ApplicationDetails';
import { Filter, LayoutGrid, LayoutList } from 'lucide-react';

export default function Home() {
  const [selectedAppId, setSelectedAppId] = useState<string | null>(mockApplications[0]?.id || null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredApplications = mockApplications.filter(
    app => statusFilter === 'all' || app.status === statusFilter
  );

  const selectedApplication = mockApplications.find(app => app.id === selectedAppId);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <Filter className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Filter Applications</h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  statusFilter === 'all'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All ({mockApplications.length})
              </button>
              <button
                onClick={() => setStatusFilter('pending')}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  statusFilter === 'pending'
                    ? 'bg-yellow-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Pending
              </button>
              <button
                onClick={() => setStatusFilter('under_review')}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  statusFilter === 'under_review'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Under Review
              </button>
              <button
                onClick={() => setStatusFilter('approved')}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  statusFilter === 'approved'
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Approved
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Applications List */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <LayoutList className="w-6 h-6 text-primary-600" />
            <h2 className="text-2xl font-bold text-gray-900">Applications</h2>
            <span className="ml-auto bg-primary-100 text-primary-800 text-sm font-semibold px-3 py-1 rounded-full">
              {filteredApplications.length}
            </span>
          </div>
          <div className="space-y-4 max-h-[calc(100vh-300px)] overflow-y-auto pr-2">
            {filteredApplications.map((app) => (
              <ApplicationCard
                key={app.id}
                application={app}
                onSelect={setSelectedAppId}
                isSelected={selectedAppId === app.id}
              />
            ))}
          </div>
        </div>

        {/* Application Details */}
        <div className="lg:col-span-2">
          {selectedApplication ? (
            <ApplicationDetails application={selectedApplication} />
          ) : (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <LayoutGrid className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Application Selected</h3>
              <p className="text-gray-500">Select an application from the list to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
