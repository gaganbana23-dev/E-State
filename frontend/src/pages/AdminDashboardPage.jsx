import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ShieldCheck,
  Building2,
  Users,
  Clock,
  Check,
  Archive,
  Trash2,
  DollarSign,
  MessageSquare,
} from 'lucide-react';
import { deleteProperty, fetchAdminProperties, updateProperty } from '../store/propertiesSlice';
import { fetchAdminDashboard, fetchAdminUsers, updateAdminUserStatus } from '../store/adminSlice';
import { fetchAdminInquiries, updateInquiryStatus } from '../store/inquiriesSlice';
import { formatPrice } from '../utilities/formatters';

export default function AdminDashboardPage() {
  const dispatch = useDispatch();
  const properties = useSelector((state) => state.properties.adminItems);
  const users = useSelector((state) => state.admin.users);
  const stats = useSelector((state) => state.admin.stats);
  const inquiries = useSelector((state) => state.inquiries.adminItems);
  const adminError = useSelector((state) => state.admin.error);
  const propertyError = useSelector((state) => state.properties.error);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    dispatch(fetchAdminDashboard());
    dispatch(fetchAdminUsers());
    dispatch(fetchAdminProperties({ status: statusFilter }));
    dispatch(fetchAdminInquiries());
  }, [dispatch, statusFilter]);

  const pendingCount = stats?.properties?.pending || 0;
  const approvedCount = stats?.properties?.approved || 0;
  const totalSaleVolume = stats?.totalPortfolioValue || 0;

  const filteredProperties = properties;

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-[#101C2C] text-white py-12 border-b border-[#C8A96B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B]">
              Admin Dashboard
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1.5">
              Platform Governance & Moderation
            </h1>
            <p className="mt-1.5 text-sm text-white/75">
              Verify submitted property listings, monitor portfolio volume, and manage user accounts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1.5 rounded-lg bg-[#C8A96B] text-[#101C2C] text-xs font-bold">
              Admin Portal
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {(adminError || propertyError) && (
          <p role="alert" className="text-sm text-red-700">{adminError || propertyError}</p>
        )}
        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Asset Volume
              </span>
              <DollarSign className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-3xl font-semibold text-[#101C2C] mt-3">
              {formatPrice(totalSaleVolume)}
            </p>
            <span className="text-xs text-[#5A6577]">Approved sales & commercial</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Total Listings
              </span>
              <Building2 className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-3xl font-semibold text-[#101C2C] mt-3">
              {stats?.properties?.total ?? properties.length}
            </p>
            <span className="text-xs text-[#5A6577]">{approvedCount} verified active</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Pending Approvals
              </span>
              <Clock className="w-5 h-5 text-[#B39252]" />
            </div>
            <p className="font-serif text-3xl font-semibold text-[#101C2C] mt-3">
              {pendingCount}
            </p>
            <span className="text-xs text-[#5A6577]">Awaiting moderation</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Registered Users
              </span>
              <Users className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-3xl font-semibold text-[#101C2C] mt-3">
              {stats?.users?.total ?? users.length}
            </p>
            <span className="text-xs text-[#5A6577]">Buyers, owners & admins</span>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">Inquiries</span>
              <MessageSquare className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-3xl font-semibold text-[#101C2C] mt-3">
              {stats?.inquiries?.total ?? inquiries.length}
            </p>
            <span className="text-xs text-[#5A6577]">Buyer conversations</span>
          </div>
        </div>

        {/* Listing Moderation Queue */}
        <div className="bg-white rounded-2xl border border-[#101C2C]/8 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#101C2C]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#C8A96B]" />
              <h2 className="font-serif text-2xl font-semibold text-[#101C2C]">
                Listing Moderation Queue
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/10">
              {['All', 'Approved', 'Pending', 'Archived', 'Rejected'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    statusFilter === tab
                      ? 'bg-[#101C2C] text-white'
                      : 'text-[#5A6577] hover:text-[#101C2C]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-[#F7F8FA] text-xs uppercase tracking-wider text-[#5A6577]">
                <tr>
                  <th className="py-3.5 px-6">Property</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Guide Price</th>
                  <th className="py-3.5 px-4">Advisor / Owner</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Moderation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#101C2C]/8">
                {!filteredProperties.length && (
                  <tr><td colSpan="6" className="py-8 text-center text-sm text-[#5A6577]">No properties match this status.</td></tr>
                )}
                {filteredProperties.map((prop) => (
                  <tr key={prop.id} className="hover:bg-[#F7F8FA]/50">
                    <td className="py-3.5 px-6">
                      <Link
                        to={`/property/${prop.id}`}
                        className="font-semibold text-[#101C2C] hover:text-[#B39252]"
                      >
                        {prop.title}
                      </Link>
                      <p className="text-xs text-[#5A6577]">{prop.location}</p>
                    </td>
                    <td className="py-3.5 px-4 text-[#5A6577]">{prop.listingType}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#101C2C]">
                      {formatPrice(prop.price, prop.listingType)}
                    </td>
                    <td className="py-3.5 px-4 text-[#5A6577]">{prop.agent}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                          prop.status === 'Approved'
                            ? 'bg-emerald-50 text-emerald-700'
                            : prop.status === 'Pending'
                            ? 'bg-[#F7F1E4] text-[#101C2C]'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {prop.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {prop.status !== 'Approved' && (
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(updateProperty({ id: prop.id, updates: { status: 'Approved' } }))
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Approve
                          </button>
                        )}
                        {prop.status !== 'Archived' && (
                          <button
                            type="button"
                            onClick={() =>
                              dispatch(updateProperty({ id: prop.id, updates: { status: 'Archived' } }))
                            }
                            className="p-1.5 rounded-lg border border-[#101C2C]/15 text-[#5A6577] hover:text-[#101C2C] cursor-pointer"
                            title="Archive listing"
                          >
                            <Archive className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Delete “${prop.title}”? This cannot be undone.`)) {
                              dispatch(deleteProperty(prop.id));
                            }
                          }}
                          className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                          title="Delete listing"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* User Registry Management */}
        <div className="bg-white rounded-2xl border border-[#101C2C]/8 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#101C2C]/8">
            <h2 className="font-serif text-2xl font-semibold text-[#101C2C]">
              Member & Owner Accounts
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#F7F8FA] text-xs uppercase tracking-wider text-[#5A6577]">
                <tr>
                  <th className="py-3.5 px-6">Name</th>
                  <th className="py-3.5 px-4">Email</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Joined</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#101C2C]/8">
                {!users.length && (
                  <tr><td colSpan="6" className="py-8 text-center text-sm text-[#5A6577]">No user records found.</td></tr>
                )}
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3.5 px-6 font-semibold text-[#101C2C]">{u.name}</td>
                    <td className="py-3.5 px-4 text-[#5A6577]">{u.email}</td>
                    <td className="py-3.5 px-4 uppercase text-xs font-semibold text-[#B39252]">
                      {u.role}
                    </td>
                    <td className="py-3.5 px-4 text-[#5A6577]">{u.joined}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          u.status === 'Active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-6 text-right">
                      <button
                        type="button"
                        onClick={() => dispatch(updateAdminUserStatus({ id: u.id, isActive: u.status !== 'Active' }))}
                        className="px-3 py-1.5 rounded-lg border border-[#101C2C]/15 text-xs font-semibold text-[#101C2C] hover:bg-[#F7F8FA] cursor-pointer"
                      >
                        {u.status === 'Active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <section className="bg-white rounded-2xl border border-[#101C2C]/8 shadow-sm p-6">
          <h2 className="font-serif text-2xl font-semibold text-[#101C2C]">Buyer Inquiries</h2>
          {inquiries.length ? (
            <div className="mt-4 divide-y divide-[#101C2C]/8">
              {inquiries.map((inquiry) => (
                <div key={inquiry.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[#101C2C]">{inquiry.propertyTitle}</p>
                    <p className="text-sm text-[#5A6577]">{inquiry.name} · {inquiry.email}</p>
                    <p className="text-sm text-[#5A6577] mt-1">{inquiry.message}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#B39252]">{inquiry.status}</span>
                    <button
                      type="button"
                      onClick={() => dispatch(updateInquiryStatus({ id: inquiry.id, status: 'Closed' }))}
                      disabled={inquiry.status === 'Closed'}
                      className="px-3 py-1.5 rounded-lg border border-[#101C2C]/15 text-xs font-semibold disabled:opacity-50"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 py-6 text-center text-sm text-[#5A6577]">No buyer inquiries yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}
