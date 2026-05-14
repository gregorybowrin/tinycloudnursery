'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { FileText, Calendar, User, Phone, Mail, Baby, Heart, CheckCircle, Clock, XCircle, Eye } from 'lucide-react';
import { toast } from 'sonner';

interface Registration {
  id: string;
  childName: string;
  childDateOfBirth: string;
  childAddress: string;
  childGender?: string;
  hoursRequired: string;
  motherName?: string;
  fatherName?: string;
  parentRelationship?: string;
  parentPhone1: string;
  parentPhone2?: string;
  parentEmail1: string;
  parentEmail2?: string;
  parentWorkplace?: string;
  emergencyName1: string;
  emergencyRelationship1: string;
  emergencyPhone1: string;
  emergencyEmail1?: string;
  emergencyWorkplace1?: string;
  emergencyWorkNumber1?: string;
  authorizedName?: string;
  authorizedRelationship?: string;
  authorizedPhone?: string;
  authorizedEmail?: string;
  authorizedWorkplace?: string;
  authorizedWorkNumber?: string;
  doctorName?: string;
  doctorPhone?: string;
  medicalInfo?: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function AdminRegistrationsPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  useEffect(() => {
    if (status === 'loading') return;
    if (!session) {
      router.push('/admin/login');
      return;
    }
    fetchRegistrations();
  }, [session, status, router]);

  const fetchRegistrations = async () => {
    try {
      const response = await fetch('/api/registrations');
      if (!response.ok) throw new Error('Failed to fetch registrations');
      const data = await response.json();
      setRegistrations(data);
    } catch (error) {
      console.error('Error fetching registrations:', error);
      toast.error('Failed to load registrations');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch('/api/registrations', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });

      if (!response.ok) throw new Error('Failed to update status');

      toast.success('Status updated successfully');
      fetchRegistrations();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: { [key: string]: string } = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      review: 'bg-blue-100 text-blue-800',
    };

    const icons: { [key: string]: any } = {
      pending: Clock,
      approved: CheckCircle,
      rejected: XCircle,
      review: Eye,
    };

    const Icon = icons[status] || Clock;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const filteredRegistrations = filterStatus === 'all'
    ? registrations
    : registrations.filter(reg => reg.status === filterStatus);

  if (status === 'loading' || loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading registrations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Child Registrations</h1>
              <p className="text-gray-600">Manage and review all registration submissions</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-sky-600">{registrations.length}</div>
              <div className="text-sm text-gray-500">Total Registrations</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex space-x-2">
          {['all', 'pending', 'review', 'approved', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filterStatus === status
                  ? 'bg-sky-500 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status === 'all' && ` (${registrations.length})`}
              {status !== 'all' && ` (${registrations.filter(r => r.status === status).length})`}
            </button>
          ))}
        </div>

        {/* Registrations List */}
        <div className="space-y-4">
          {filteredRegistrations.length === 0 ? (
            <div className="bg-white rounded-lg p-12 text-center">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No registrations found</h3>
              <p className="text-gray-500">There are no registrations matching the selected filter.</p>
            </div>
          ) : (
            filteredRegistrations.map((registration) => (
              <div
                key={registration.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Baby className="w-5 h-5 text-sky-600" />
                      <h3 className="text-xl font-bold text-gray-900">{registration.childName}</h3>
                      {getStatusBadge(registration.status)}
                    </div>
                    <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>DOB: {registration.childDateOfBirth}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4" />
                        <span>{registration.hoursRequired}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4" />
                        <span>{registration.motherName || registration.fatherName || 'Parent'}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>{registration.parentPhone1}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="w-4 h-4" />
                        <span>{registration.parentEmail1}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>Submitted: {new Date(registration.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedRegistration(registration)}
                    className="ml-4 px-4 py-2 bg-sky-50 text-sky-600 rounded-lg hover:bg-sky-100 transition-colors text-sm font-medium"
                  >
                    View Details
                  </button>
                </div>

                {/* Quick Actions */}
                <div className="flex space-x-2 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => updateStatus(registration.id, 'review')}
                    className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-xs font-medium"
                  >
                    Mark as Review
                  </button>
                  <button
                    onClick={() => updateStatus(registration.id, 'approved')}
                    className="px-3 py-1 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 text-xs font-medium"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => updateStatus(registration.id, 'rejected')}
                    className="px-3 py-1 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 text-xs font-medium"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Detail Modal */}
        {selectedRegistration && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">Registration Details</h2>
                <button
                  onClick={() => setSelectedRegistration(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Child Info */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <Baby className="w-5 h-5 mr-2 text-sky-600" />
                    Child Information
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 grid md:grid-cols-2 gap-3 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedRegistration.childName}</div>
                    <div><span className="font-medium">DOB:</span> {selectedRegistration.childDateOfBirth}</div>
                    <div><span className="font-medium">Gender:</span> {selectedRegistration.childGender || 'N/A'}</div>
                    <div><span className="font-medium">Hours:</span> {selectedRegistration.hoursRequired}</div>
                    <div className="md:col-span-2"><span className="font-medium">Address:</span> {selectedRegistration.childAddress}</div>
                  </div>
                </div>

                {/* Parent Info */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <User className="w-5 h-5 mr-2 text-purple-600" />
                    Parent/Guardian Information
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 grid md:grid-cols-2 gap-3 text-sm">
                    <div><span className="font-medium">Mother:</span> {selectedRegistration.motherName || 'N/A'}</div>
                    <div><span className="font-medium">Father:</span> {selectedRegistration.fatherName || 'N/A'}</div>
                    <div><span className="font-medium">Relationship:</span> {selectedRegistration.parentRelationship || 'N/A'}</div>
                    <div><span className="font-medium">Workplace:</span> {selectedRegistration.parentWorkplace || 'N/A'}</div>
                    <div><span className="font-medium">Phone 1:</span> {selectedRegistration.parentPhone1}</div>
                    <div><span className="font-medium">Phone 2:</span> {selectedRegistration.parentPhone2 || 'N/A'}</div>
                    <div><span className="font-medium">Email 1:</span> {selectedRegistration.parentEmail1}</div>
                    <div><span className="font-medium">Email 2:</span> {selectedRegistration.parentEmail2 || 'N/A'}</div>
                  </div>
                </div>

                {/* Emergency Contact */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <Phone className="w-5 h-5 mr-2 text-red-600" />
                    Emergency Contact
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 grid md:grid-cols-2 gap-3 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedRegistration.emergencyName1}</div>
                    <div><span className="font-medium">Relationship:</span> {selectedRegistration.emergencyRelationship1}</div>
                    <div><span className="font-medium">Phone:</span> {selectedRegistration.emergencyPhone1}</div>
                    <div><span className="font-medium">Email:</span> {selectedRegistration.emergencyEmail1 || 'N/A'}</div>
                    <div><span className="font-medium">Workplace:</span> {selectedRegistration.emergencyWorkplace1 || 'N/A'}</div>
                    <div><span className="font-medium">Work Phone:</span> {selectedRegistration.emergencyWorkNumber1 || 'N/A'}</div>
                  </div>
                </div>

                {/* Authorized Pickup */}
                {selectedRegistration.authorizedName && (
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                      <User className="w-5 h-5 mr-2 text-orange-600" />
                      Authorized Pickup Person
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4 grid md:grid-cols-2 gap-3 text-sm">
                      <div><span className="font-medium">Name:</span> {selectedRegistration.authorizedName}</div>
                      <div><span className="font-medium">Relationship:</span> {selectedRegistration.authorizedRelationship || 'N/A'}</div>
                      <div><span className="font-medium">Phone:</span> {selectedRegistration.authorizedPhone || 'N/A'}</div>
                      <div><span className="font-medium">Email:</span> {selectedRegistration.authorizedEmail || 'N/A'}</div>
                      <div><span className="font-medium">Workplace:</span> {selectedRegistration.authorizedWorkplace || 'N/A'}</div>
                      <div><span className="font-medium">Work Phone:</span> {selectedRegistration.authorizedWorkNumber || 'N/A'}</div>
                    </div>
                  </div>
                )}

                {/* Medical Info */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3 flex items-center">
                    <Heart className="w-5 h-5 mr-2 text-pink-600" />
                    Medical Information
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                    <div><span className="font-medium">Doctor:</span> {selectedRegistration.doctorName || 'N/A'}</div>
                    <div><span className="font-medium">Doctor's Phone:</span> {selectedRegistration.doctorPhone || 'N/A'}</div>
                    {selectedRegistration.medicalInfo && (
                      <div>
                        <span className="font-medium">Medical Notes:</span>
                        <p className="mt-1 text-gray-600 whitespace-pre-wrap">{selectedRegistration.medicalInfo}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Status Actions */}
                <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      updateStatus(selectedRegistration.id, 'review');
                      setSelectedRegistration(null);
                    }}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                  >
                    Mark as Review
                  </button>
                  <button
                    onClick={() => {
                      updateStatus(selectedRegistration.id, 'approved');
                      setSelectedRegistration(null);
                    }}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => {
                      updateStatus(selectedRegistration.id, 'rejected');
                      setSelectedRegistration(null);
                    }}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
