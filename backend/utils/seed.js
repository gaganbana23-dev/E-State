import dotenv from 'dotenv';
import { pathToFileURL } from 'node:url';
import { clearDB, closeDB, connectDB } from '../config/db.js';
import { createUser } from '../models/User.js';
import { createProperty } from '../models/Property.js';
import { createInquiry } from '../models/Inquiry.js';
import { addWishlistProperty } from '../models/Wishlist.js';

dotenv.config();

export async function seedDatabase({ closeConnection = true } = {}) {
  await connectDB();
  await clearDB();

  const demoPassword = process.env.SEED_DEMO_PASSWORD || 'anything';
  const [buyer, owner, secondOwner, admin] = await Promise.all([
    createUser({
      name: 'Aarav Mehta',
      email: 'buyer@estatehub.com',
      password: demoPassword,
      phone: '+91 98765 43210',
    }),
    createUser({
      name: 'Riya Kapoor',
      email: 'owner@estatehub.com',
      password: demoPassword,
      phone: '+91 98765 12345',
      role: 'owner',
    }),
    createUser({
      name: 'Arjun Mehta',
      email: 'arjun.mehta@estatehub.com',
      password: demoPassword,
      phone: '+91 98100 12345',
      role: 'owner',
    }),
    createUser({
      name: 'Ananya Rao',
      email: 'admin@estatehub.com',
      password: demoPassword,
      phone: '+91 98450 12345',
      role: 'admin',
    }),
  ]);

  const propertyData = [
    {
      title: 'Juhu Sea-Facing Pavilion',
      description: 'A contemporary Juhu residence with a sea-facing terrace, landscaped courtyard, and private pool.',
      price: 185000000,
      location: 'Mumbai, Maharashtra',
      neighborhood: 'Juhu',
      propertyType: 'Villa',
      listingType: 'Buy',
      bedrooms: 5,
      bathrooms: 6,
      area: 6420,
      amenities: ['Sea-Facing Terrace', 'Private Pool', 'Smart Home', 'Landscaped Courtyard'],
      images: [{ url: '/images/prop-1.jpg', publicId: '' }],
      owner: owner._id,
      status: 'Approved',
    },
    {
      title: 'Lutyens Delhi Sky Penthouse',
      description: 'A light-filled Delhi penthouse with a private lift lobby, expansive balcony, and landscaped views.',
      price: 89000000,
      location: 'New Delhi, Delhi',
      neighborhood: "Lutyens' Delhi",
      propertyType: 'Penthouse',
      listingType: 'Buy',
      bedrooms: 4,
      bathrooms: 4.5,
      area: 4180,
      amenities: ['Private Lift', 'Wraparound Balcony', 'Concierge', 'Wellness Room'],
      images: [{ url: '/images/prop-2.jpg', publicId: '' }],
      owner: secondOwner._id,
      status: 'Approved',
    },
    {
      title: 'Jubilee Hills Courtyard Villa',
      description: 'A Hyderabad stone villa arranged around a shaded courtyard with mature trees and a private pool.',
      price: 67500000,
      location: 'Hyderabad, Telangana',
      neighborhood: 'Jubilee Hills',
      propertyType: 'Villa',
      listingType: 'Buy',
      bedrooms: 5,
      bathrooms: 5.5,
      area: 5540,
      amenities: ['Private Pool', 'Gated Driveway', 'Guest Suite', 'Home Gym'],
      images: [{ url: '/images/prop-3.jpg', publicId: '' }],
      owner: owner._id,
      status: 'Approved',
    },
    {
      title: 'Candolim Beachfront Residence',
      description: 'A furnished Goa residence near Candolim beach with a shaded veranda and garden access.',
      price: 225000,
      location: 'Candolim, Goa',
      neighborhood: 'Candolim',
      propertyType: 'Villa',
      listingType: 'Rent',
      bedrooms: 4,
      bathrooms: 4.5,
      area: 4600,
      amenities: ['Beach Access', 'Veranda', 'Garden', 'Furnished'],
      images: [{ url: '/images/prop-4.jpg', publicId: '' }],
      owner: owner._id,
      status: 'Approved',
    },
    {
      title: 'Indiranagar Garden Apartment',
      description: 'A Bengaluru apartment with a private garden balcony, resident lounge, and convenient metro access.',
      price: 185000,
      location: 'Bengaluru, Karnataka',
      neighborhood: 'Indiranagar',
      propertyType: 'Apartment',
      listingType: 'Rent',
      bedrooms: 3,
      bathrooms: 3.5,
      area: 2940,
      amenities: ['Garden Balcony', 'Resident Lounge', 'Metro Access'],
      images: [{ url: '/images/prop-5.jpg', publicId: '' }],
      owner: secondOwner._id,
      status: 'Approved',
    },
    {
      title: 'BKC Executive Office Floor',
      description: 'A column-free commercial floor in Bandra Kurla Complex with meeting suites and a private reception.',
      price: 145000000,
      location: 'Mumbai, Maharashtra',
      neighborhood: 'Bandra Kurla Complex',
      propertyType: 'Office Tower',
      listingType: 'Commercial',
      bedrooms: 6,
      bathrooms: 4,
      area: 9800,
      amenities: ['Private Reception', 'Boardroom', 'Visitor Parking'],
      images: [{ url: '/images/prop-6.jpg', publicId: '' }],
      owner: secondOwner._id,
      status: 'Approved',
    },
    {
      title: 'Lonavala Sahyadri Estate',
      description: 'A hill-country estate near Lonavala with a broad deck, garden, and views of the Sahyadri range.',
      price: 98500000,
      location: 'Lonavala, Maharashtra',
      neighborhood: 'Sahyadri Foothills',
      propertyType: 'Estate',
      listingType: 'Buy',
      bedrooms: 5,
      bathrooms: 5.5,
      area: 5810,
      amenities: ['View Deck', 'Garden', 'Fitness Room'],
      images: [{ url: '/images/recent-1.jpg', publicId: '' }],
      owner: secondOwner._id,
      status: 'Pending',
    },
  ];
  const properties = await Promise.all(propertyData.map((property) => createProperty(property)));

  await addWishlistProperty(buyer._id, properties[0]._id);
  await addWishlistProperty(buyer._id, properties[1]._id);
  await createInquiry({
    user: buyer._id,
    property: properties[0]._id,
    owner: owner._id,
    message: 'I would like to schedule a private property visit this weekend.',
    contactDetails: {
      name: buyer.name,
      email: buyer.email,
      phone: buyer.phone,
      preferredDate: 'Flexible',
    },
  });

  const summary = {
    users: 4,
    properties: properties.length,
    inquiries: 1,
    wishlists: 1,
    accounts: {
      buyer: buyer.email,
      owner: owner.email,
      admin: admin.email,
    },
  };

  if (closeConnection) await closeDB();
  return summary;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  seedDatabase()
    .then((result) => console.log('EstateHub MongoDB database seeded successfully:', result))
    .catch((error) => {
      console.error('Seed failed:', error);
      process.exitCode = 1;
    });
}
