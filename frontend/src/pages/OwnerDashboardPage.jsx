import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Building2,
  PlusCircle,
  CheckCircle2,
  Clock,
  Trash2,
  Eye,
  MessageSquare,
  Pencil,
} from 'lucide-react';
import { createProperty, deleteProperty, fetchOwnerProperties, updateProperty } from '../store/propertiesSlice';
import { fetchOwnerInquiries, updateInquiryStatus } from '../store/inquiriesSlice';
import { formatPrice, formatArea } from '../utilities/formatters';

export default function OwnerDashboardPage({ startWithForm = false }) {
  const dispatch = useDispatch();
  const { ownerItems: allProperties, saving, error } = useSelector((state) => state.properties);
  const inquiries = useSelector((state) => state.inquiries.ownerItems);
  const inquiryLoading = useSelector((state) => state.inquiries.loading);
  const inquiryError = useSelector((state) => state.inquiries.error);

  const [showCreateForm, setShowCreateForm] = useState(startWithForm);
  const [form, setForm] = useState({
    title: '',
    location: '',
    neighborhood: '',
    listingType: 'Buy',
    propertyType: 'Villa',
    price: '',
    bedrooms: '4',
    bathrooms: '4',
    area: '',
    description: '',
    amenities: '',
  });
  const [images, setImages] = useState([]);
  const [editingProperty, setEditingProperty] = useState(null);
  const [errors, setErrors] = useState({});
  const [createdBanner, setCreatedBanner] = useState('');

  const ownerListings = allProperties;

  useEffect(() => {
    dispatch(fetchOwnerProperties());
    dispatch(fetchOwnerInquiries());
  }, [dispatch]);

  const validate = () => {
    const next = {};
    if (!form.title.trim() || form.title.trim().length < 4) {
      next.title = 'Enter a property title (at least 4 characters).';
    }
    if (!form.location.trim()) {
      next.location = 'Enter city and state/country.';
    }
    if (!form.price || Number(form.price) <= 0) {
      next.price = 'Enter a valid guide price.';
    }
    if (!form.area || Number(form.area) < 100) {
      next.area = 'Enter interior area (100+ sq ft).';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description = 'Add a concise architectural description (15+ characters).';
    }
    return next;
  };

  const handleCreateProperty = async (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    try {
      const propertyData = {
        ...form,
        price: Number(form.price),
        bedrooms: Number(form.bedrooms),
        bathrooms: Number(form.bathrooms),
        area: Number(form.area),
        amenities: form.amenities.split(',').map((item) => item.trim()).filter(Boolean),
        images,
      };
      if (editingProperty) {
        await dispatch(updateProperty({ id: editingProperty.id, updates: propertyData })).unwrap();
        setCreatedBanner(`"${form.title}" has been updated.`);
      } else {
        await dispatch(createProperty(propertyData)).unwrap();
        setCreatedBanner(`"${form.title}" is now published and visible to buyers.`);
      }
    } catch {
      return;
    }
    setForm({
      title: '',
      location: '',
      neighborhood: '',
      listingType: 'Buy',
      propertyType: 'Villa',
      price: '',
      bedrooms: '4',
      bathrooms: '4',
      area: '',
      description: '',
      amenities: '',
    });
    setImages([]);
    setEditingProperty(null);
    setShowCreateForm(false);
  };

  const startEditing = (property) => {
    setEditingProperty(property);
    setForm({
      title: property.title,
      location: property.location,
      neighborhood: property.neighborhood || '',
      listingType: property.listingType,
      propertyType: property.propertyType,
      price: String(property.price),
      bedrooms: String(property.bedrooms),
      bathrooms: String(property.bathrooms),
      area: String(property.area),
      description: property.description,
      amenities: property.amenities.join(', '),
    });
    setImages([]);
    setShowCreateForm(true);
  };

  return (
    <div className="bg-[#F7F8FA] min-h-screen">
      <section className="bg-[#101C2C] text-white py-12 border-b border-[#C8A96B]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A96B]">
              Owner Dashboard
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold mt-1.5">
              Property Portfolio & Listings
            </h1>
            <p className="mt-1.5 text-sm text-white/75">
              Publish new properties, manage listing status, and respond to prospective buyer inquiries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1.5 rounded-lg bg-[#C8A96B] text-[#101C2C] text-xs font-bold">
              Owner Portal
            </span>
            <button
              type="button"
              onClick={() => setShowCreateForm((s) => !s)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#C8A96B] hover:bg-[#B39252] text-[#101C2C] text-xs font-bold transition-colors cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{showCreateForm ? 'Close Form' : 'Add New Property'}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {inquiryError && <p role="alert" className="text-sm text-red-700">{inquiryError}</p>}
        {createdBanner && (
          <div className="p-4 rounded-xl bg-[#F7F1E4] border border-[#C8A96B]/50 flex items-center justify-between gap-3 text-sm text-[#101C2C]">
            <span className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="w-5 h-5 text-[#B39252] shrink-0" />
              {createdBanner}
            </span>
            <button
              type="button"
              onClick={() => setCreatedBanner('')}
              className="text-xs font-semibold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                My Listings
              </span>
              <Building2 className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-4xl font-semibold text-[#101C2C] mt-3">
              {ownerListings.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Active Approved
              </span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="font-serif text-4xl font-semibold text-[#101C2C] mt-3">
              {ownerListings.filter((l) => l.status === 'Approved').length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Pending Review
              </span>
              <Clock className="w-5 h-5 text-[#B39252]" />
            </div>
            <p className="font-serif text-4xl font-semibold text-[#101C2C] mt-3">
              {ownerListings.filter((l) => l.status === 'Pending').length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#101C2C]/8 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5A6577]">
                Buyer Inquiries
              </span>
              <MessageSquare className="w-5 h-5 text-[#C8A96B]" />
            </div>
            <p className="font-serif text-4xl font-semibold text-[#101C2C] mt-3">
              {inquiries.length}
            </p>
          </div>
        </div>

        {/* Add Property Form */}
        {showCreateForm && (
          <form
            onSubmit={handleCreateProperty}
            noValidate
            className="bg-white rounded-2xl p-7 sm:p-8 border border-[#C8A96B]/40 shadow-md space-y-5"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B39252]">
                Submit Listing
              </span>
              <h2 className="font-serif text-3xl font-semibold text-[#101C2C] mt-1">
                {editingProperty ? 'Edit Property' : 'List a New Property'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="own-title" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Property Title *
                </label>
                <input
                  id="own-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., The Horizon Glass Villa"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                />
                {errors.title && <p className="mt-1 text-xs text-red-600">{errors.title}</p>}
              </div>

              <div>
                <label htmlFor="own-category" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Listing Category
                </label>
                <select
                  id="own-category"
                  value={form.listingType}
                  onChange={(e) => setForm({ ...form, listingType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B]"
                >
                  <option value="Buy">For Sale (Buy)</option>
                  <option value="Rent">For Rent</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div>
                <label htmlFor="own-location" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  City & State *
                </label>
                <input
                  id="own-location"
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Mumbai, Maharashtra"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                />
                {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
              </div>

              <div>
                <label htmlFor="own-neighborhood" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Neighborhood
                </label>
                <input
                  id="own-neighborhood"
                  type="text"
                  value={form.neighborhood}
                  onChange={(e) => setForm({ ...form, neighborhood: e.target.value })}
                  placeholder="Tribeca"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="own-type" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Property Type
                </label>
                <select
                  id="own-type"
                  value={form.propertyType}
                  onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B]"
                >
                  <option value="Villa">Villa</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Estate">Estate</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Office Tower">Office Tower</option>
                </select>
              </div>

              <div>
                <label htmlFor="own-price" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Price (INR) *
                </label>
                <input
                  id="own-price"
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  placeholder="5500000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                />
                {errors.price && <p className="mt-1 text-xs text-red-600">{errors.price}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="own-bhk" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    BHK / Suites
                  </label>
                  <input
                    id="own-bhk"
                    type="number"
                    min="1"
                    value={form.bedrooms}
                    onChange={(e) => setForm({ ...form, bedrooms: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B]"
                  />
                </div>
                <div>
                  <label htmlFor="own-baths" className="block text-xs font-semibold text-[#101C2C] mb-1">
                    Baths
                  </label>
                  <input
                    id="own-baths"
                    type="number"
                    min="1"
                    step="0.5"
                    value={form.bathrooms}
                    onChange={(e) => setForm({ ...form, bathrooms: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="own-area" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Interior Area (sq ft) *
                </label>
                <input
                  id="own-area"
                  type="number"
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: e.target.value })}
                  placeholder="4200"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white"
                />
                {errors.area && <p className="mt-1 text-xs text-red-600">{errors.area}</p>}
              </div>

              <div className="md:col-span-3">
                <label htmlFor="own-images" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Property Images (up to 8, JPEG/PNG/WebP, 5 MB each)
                </label>
                <input
                  id="own-images"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  onChange={(event) => {
                    const selected = Array.from(event.target.files || []);
                    const invalid = selected.some((file) => !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024);
                    if (selected.length > 8 || invalid) {
                      setErrors((previous) => ({ ...previous, images: 'Choose up to 8 JPEG, PNG, or WebP images no larger than 5 MB each.' }));
                      event.target.value = '';
                      return;
                    }
                    setErrors((previous) => ({ ...previous, images: '' }));
                    setImages(selected);
                  }}
                  className="block w-full text-sm text-[#5A6577] file:mr-3 file:rounded-lg file:border-0 file:bg-[#101C2C] file:px-4 file:py-2 file:text-white"
                />
                {errors.images && <p className="mt-1 text-xs text-red-600">{errors.images}</p>}
                <p className="mt-1 text-xs text-[#5A6577]">{images.length} new image{images.length === 1 ? '' : 's'} selected</p>
              </div>

              <div>
                <label htmlFor="own-amenities" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Amenities (comma-separated)
                </label>
                <input
                  id="own-amenities"
                  type="text"
                  value={form.amenities}
                  onChange={(e) => setForm({ ...form, amenities: e.target.value })}
                  placeholder="Pool, terrace, concierge"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B]"
                />
              </div>

              <div className="md:col-span-3">
                <label htmlFor="own-desc" className="block text-xs font-semibold text-[#101C2C] mb-1">
                  Architectural Description *
                </label>
                <textarea
                  id="own-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Describe the materials, views, and bespoke amenities..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F8FA] border border-[#101C2C]/12 text-sm focus:outline-none focus:border-[#C8A96B] focus:bg-white resize-none"
                />
                {errors.description && (
                  <p className="mt-1 text-xs text-red-600">{errors.description}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-5 py-2.5 rounded-xl border border-[#101C2C]/20 text-sm font-semibold text-[#101C2C] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#101C2C] hover:bg-[#182940] text-white text-sm font-semibold cursor-pointer border border-[#C8A96B]/40"
              >
                {saving ? 'Saving...' : editingProperty ? 'Save Changes' : 'Publish Property'}
              </button>
            </div>
          </form>
        )}

        {/* Owner Portfolio Table */}
        <div className="bg-white rounded-2xl border border-[#101C2C]/8 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#101C2C]/8">
            <h2 className="font-serif text-2xl font-semibold text-[#101C2C]">
              Managed Properties
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-[#F7F8FA] text-xs uppercase tracking-wider text-[#5A6577]">
                <tr>
                  <th className="py-3.5 px-6">Property</th>
                  <th className="py-3.5 px-4">Type</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Area</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#101C2C]/8">
                {!ownerListings.length && (
                  <tr><td colSpan="6" className="py-8 text-center text-sm text-[#5A6577]">You have not listed any properties yet.</td></tr>
                )}
                {ownerListings.map((prop) => (
                  <tr key={prop.id} className="hover:bg-[#F7F8FA]/50">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={prop.image}
                          alt=""
                          className="w-14 h-10 rounded-lg object-cover shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-[#101C2C]">{prop.title}</p>
                          <p className="text-xs text-[#5A6577]">{prop.location}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[#5A6577]">
                      {prop.listingType} · {prop.propertyType}
                    </td>
                    <td className="py-4 px-4 font-semibold text-[#101C2C]">
                      {formatPrice(prop.price, prop.listingType)}
                    </td>
                    <td className="py-4 px-4 text-[#5A6577]">{formatArea(prop.area)}</td>
                    <td className="py-4 px-4">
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
                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => startEditing(prop)}
                          className="p-2 rounded-lg text-[#5A6577] hover:text-[#101C2C] hover:bg-[#F7F8FA]"
                          title="Edit Listing"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <Link
                          to={`/property/${prop.id}`}
                          className="p-2 rounded-lg text-[#5A6577] hover:text-[#101C2C] hover:bg-[#F7F8FA]"
                          title="View Listing"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => dispatch(updateProperty({
                            id: prop.id,
                            updates: { status: prop.status === 'Archived' ? 'Pending' : 'Archived' },
                          }))}
                          className="px-2.5 py-1 rounded-lg border border-[#101C2C]/15 text-xs font-medium text-[#101C2C] hover:bg-[#F7F8FA] cursor-pointer"
                        >
                          {prop.status === 'Archived' ? 'Restore' : 'Archive'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Delete “${prop.title}”? This cannot be undone.`)) {
                              dispatch(deleteProperty(prop.id));
                            }
                          }}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                          title="Delete Listing"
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

        {/* Incoming Inquiries */}
        <div className="bg-white rounded-2xl p-6 border border-[#101C2C]/8 shadow-sm">
          <h2 className="font-serif text-2xl font-semibold text-[#101C2C] mb-4">
            Incoming Lead Inquiries
          </h2>
          <div className="divide-y divide-[#101C2C]/8">
            {inquiryLoading && !inquiries.length && (
              <p role="status" className="py-6 text-center text-sm text-[#5A6577]">Loading received inquiries…</p>
            )}
            {!inquiryLoading && !inquiries.length && (
              <p className="py-6 text-center text-sm text-[#5A6577]">No buyer inquiries have arrived yet.</p>
            )}
            {inquiries.map((inq) => (
              <div
                key={inq.id}
                className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="font-semibold text-[#101C2C]">
                    {inq.name} <span className="font-normal text-[#5A6577]">({inq.email})</span>
                  </p>
                  <p className="text-xs font-medium text-[#B39252] mt-0.5">
                    Property: {inq.propertyTitle} · Visit: {inq.visitDate}
                  </p>
                  <p className="text-sm text-[#5A6577] mt-1">{inq.message}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(updateInquiryStatus({ id: inq.id, status: 'Scheduled' }))
                    }
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                      inq.status === 'Scheduled'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-[#F7F8FA] text-[#101C2C] border border-[#101C2C]/15 hover:border-[#C8A96B]'
                    }`}
                  >
                    {inq.status === 'Scheduled' ? 'Tour Scheduled' : 'Approve Tour'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
