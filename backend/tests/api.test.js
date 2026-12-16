import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

let server;
let baseUrl;
let tokens;
let properties;
let buyerId;
let closeDB;

async function request(path, { method = 'GET', token, cookie, body } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (cookie) headers.Cookie = cookie;
  const isFormData = body instanceof FormData;
  if (body && !isFormData) headers['Content-Type'] = 'application/json';

  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    ...(body ? { body: isFormData ? body : JSON.stringify(body) } : {}),
  });
  return {
    status: response.status,
    body: await response.json(),
    setCookie: response.headers.get('set-cookie'),
    cookie: response.headers.get('set-cookie')?.split(';')[0],
  };
}

before(async () => {
  process.env.NODE_ENV = 'test';
  process.env.JWT_SECRET = 'estatehub-test-secret';
  process.env.MONGODB_URI = ':memory:';

  const [{ connectDB }, userModel, propertyModel, tokenModule, { default: app }] = await Promise.all([
    import('../config/db.js'),
    import('../models/User.js'),
    import('../models/Property.js'),
    import('../utils/generateToken.js'),
    import('../server.js'),
  ]);
  closeDB = (await import('../config/db.js')).closeDB;
  await connectDB(':memory:');

  const [buyer, owner, admin] = await Promise.all([
    userModel.createUser({ name: 'Test Buyer', email: 'buyer@example.com', password: 'password123' }),
    userModel.createUser({ name: 'Test Owner', email: 'owner@example.com', password: 'password123', role: 'owner' }),
    userModel.createUser({ name: 'Test Admin', email: 'admin@example.com', password: 'password123', role: 'admin' }),
  ]);
  buyerId = buyer._id;

  tokens = {
    buyer: tokenModule.generateToken(buyer._id, buyer.role),
    owner: tokenModule.generateToken(owner._id, owner.role),
    admin: tokenModule.generateToken(admin._id, admin.role),
  };

  properties = await Promise.all([
    propertyModel.createProperty({
      title: 'Approved Test Residence',
      description: 'A verified property used for API integration testing.',
      price: 500000,
      location: 'Test City',
      propertyType: 'Apartment',
      listingType: 'Buy',
      bedrooms: 2,
      bathrooms: 2,
      area: 1200,
      owner: owner._id,
      status: 'Approved',
    }),
    propertyModel.createProperty({
      title: 'Pending Test Residence',
      description: 'An unapproved property used for API integration testing.',
      price: 600000,
      location: 'Test City',
      propertyType: 'Apartment',
      listingType: 'Buy',
      bedrooms: 3,
      bathrooms: 2,
      area: 1400,
      owner: owner._id,
      status: 'Pending',
    }),
  ]);

  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  if (server) await new Promise((resolve) => server.close(resolve));
  await closeDB?.();
});

test('authentication registration, login, and current-user routes', async () => {
  const registration = await request('/auth/register', {
    method: 'POST',
    body: {
      name: 'Registered Owner',
      email: 'new-owner@example.com',
      password: 'password123',
      role: 'owner',
    },
  });
  assert.equal(registration.status, 201);
  assert.equal(registration.body.user.role, 'owner');
  assert.equal('password' in registration.body.user, false);
  assert.equal('token' in registration.body, false);
  assert.match(registration.setCookie, /^estatehub_token=/);
  assert.match(registration.setCookie, /HttpOnly/i);

  const login = await request('/auth/login', {
    method: 'POST',
    body: { email: 'new-owner@example.com', password: 'password123' },
  });
  assert.equal(login.status, 200);
  assert.equal('token' in login.body, false);
  assert.equal((await request('/auth/me', { cookie: login.cookie })).status, 200);
  const logout = await request('/auth/logout', { method: 'POST', cookie: login.cookie });
  assert.equal(logout.status, 200);
  assert.match(logout.setCookie, /Expires=Thu, 01 Jan 1970/i);
  assert.equal((await request('/auth/me')).status, 401);
  assert.equal((await request('/auth/me')).status, 401);

  const adminSignup = await request('/auth/register', {
    method: 'POST',
    body: {
      name: 'Public Admin',
      email: 'public-admin@example.com',
      password: 'password123',
      role: 'admin',
    },
  });
  assert.equal(adminSignup.status, 400);
});

test('property routes enforce approval visibility and owner permissions', async () => {
  const summary = await request('/properties/summary');
  assert.equal(summary.status, 200);
  assert.equal(summary.body.data.approvedListings, 1);

  const list = await request('/properties');
  assert.equal(list.status, 200);
  assert.equal(list.body.data.some((property) => property._id === properties[1]._id), false);
  const filtered = await request('/properties?listingType=Buy&minPrice=450000&maxPrice=550000&page=1&limit=1&sort=price_asc');
  assert.equal(filtered.status, 200);
  assert.equal(filtered.body.total, 1);
  assert.equal(filtered.body.data[0]._id, properties[0]._id);
  assert.equal((await request(`/properties/${properties[0]._id}`)).status, 200);
  assert.equal((await request(`/properties/${properties[1]._id}`)).status, 404);
  assert.equal((await request(`/properties/${properties[1]._id}`, { token: tokens.owner })).status, 200);
  assert.equal((await request(`/properties/${properties[1]._id}`, { token: tokens.admin })).status, 200);
  assert.equal((await request('/properties/not-an-id')).status, 400);

  const created = await request('/properties', {
    method: 'POST',
    token: tokens.owner,
    body: {
      title: 'New Test Residence',
      description: 'A new residence created for API integration testing.',
      price: 700000,
      location: 'Test City',
      propertyType: 'Apartment',
      listingType: 'Buy',
      bedrooms: 2,
      bathrooms: 2,
      area: 1300,
    },
  });
  assert.equal(created.status, 201);
  assert.equal(created.body.data.status, 'Approved');
  const buyerListings = await request('/properties');
  assert.equal(
    buyerListings.body.data.some((property) => property._id === created.body.data._id),
    true
  );
  assert.equal((await request(`/properties/${created.body.data._id}`)).status, 200);

  const updated = await request(`/properties/${created.body.data._id}`, {
    method: 'PUT',
    token: tokens.owner,
    body: { title: 'Updated Test Residence' },
  });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.data.title, 'Updated Test Residence');
  assert.equal((await request('/properties', { method: 'POST', token: tokens.buyer })).status, 403);
  assert.equal(
    (await request(`/properties/${created.body.data._id}`, { method: 'DELETE', token: tokens.owner })).status,
    200
  );

  const uploadForm = new FormData();
  uploadForm.set('title', 'Uploaded Test Residence');
  uploadForm.set('description', 'An uploaded residence used to verify multiple local images.');
  uploadForm.set('price', '800000');
  uploadForm.set('location', 'Test City');
  uploadForm.set('propertyType', 'Apartment');
  uploadForm.set('listingType', 'Buy');
  uploadForm.set('bedrooms', '2');
  uploadForm.set('bathrooms', '2');
  uploadForm.set('area', '1250');
  const tinyPng = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+a0u8AAAAASUVORK5CYII=', 'base64');
  uploadForm.append('images', new Blob([tinyPng], { type: 'image/png' }), 'one.png');
  uploadForm.append('images', new Blob([tinyPng], { type: 'image/png' }), 'two.png');

  const uploaded = await request('/properties', {
    method: 'POST',
    token: tokens.owner,
    body: uploadForm,
  });
  assert.equal(uploaded.status, 201);
  assert.equal(uploaded.body.data.images.length, 2);
  const mediaResponse = await fetch(`http://127.0.0.1:${server.address().port}${uploaded.body.data.images[0].url}`);
  assert.equal(mediaResponse.status, 200);
  await request(`/properties/${uploaded.body.data._id}`, {
    method: 'DELETE',
    token: tokens.owner,
  });
  assert.equal(
    (await fetch(`http://127.0.0.1:${server.address().port}${uploaded.body.data.images[0].url}`)).status,
    404
  );
});

test('wishlist routes require auth and only accept approved properties', async () => {
  assert.equal((await request('/wishlist')).status, 401);
  assert.equal(
    (await request(`/wishlist/${properties[1]._id}`, { method: 'POST', token: tokens.buyer })).status,
    404
  );

  const added = await request(`/wishlist/${properties[0]._id}`, {
    method: 'POST',
    token: tokens.buyer,
  });
  assert.equal(added.status, 200);
  assert.equal(added.body.count, 1);
  assert.equal((await request('/wishlist', { token: tokens.buyer })).body.count, 1);

  const removed = await request(`/wishlist/${properties[0]._id}`, {
    method: 'DELETE',
    token: tokens.buyer,
  });
  assert.equal(removed.status, 200);
  assert.equal(removed.body.count, 0);
});

test('inquiry routes enforce visibility, ownership, and status validation', async () => {
  const contactDetails = {
    name: 'Test Buyer',
    email: 'buyer@example.com',
    phone: '5551234567',
  };
  const pendingInquiry = await request('/inquiries', {
    method: 'POST',
    token: tokens.buyer,
    body: { property: properties[1]._id, message: 'Please share more details.', contactDetails },
  });
  assert.equal(pendingInquiry.status, 404);

  const created = await request('/inquiries', {
    method: 'POST',
    token: tokens.buyer,
    body: { property: properties[0]._id, message: 'Please share more details.', contactDetails },
  });
  assert.equal(created.status, 201);
  assert.equal((await request('/inquiries', { token: tokens.buyer })).body.count, 1);
  assert.equal((await request('/inquiries/buyer', { token: tokens.buyer })).body.count, 1);
  assert.equal((await request('/inquiries/owner', { token: tokens.owner })).body.count, 1);
  assert.equal(
    (await request(`/inquiries/${created.body.data._id}/status`, {
      method: 'PATCH',
      token: tokens.buyer,
      body: { status: 'Closed' },
    })).status,
    403
  );

  const updated = await request(`/inquiries/${created.body.data._id}`, {
    method: 'PATCH',
    token: tokens.owner,
    body: { status: 'Scheduled' },
  });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.data.status, 'Scheduled');
});

test('admin endpoints are role protected and return data', async () => {
  assert.equal((await request('/admin/stats', { token: tokens.owner })).status, 403);
  assert.equal((await request('/admin/stats', { token: tokens.admin })).status, 200);
  assert.equal((await request('/admin/dashboard', { token: tokens.admin })).status, 200);
  assert.equal((await request('/admin/users', { token: tokens.admin })).status, 200);
  assert.equal((await request('/admin/properties', { token: tokens.admin })).status, 200);
  assert.equal((await request('/admin/inquiries', { token: tokens.admin })).status, 200);
  const status = await request(`/admin/users/${buyerId}/status`, {
    method: 'PATCH',
    token: tokens.admin,
    body: { isActive: false },
  });
  assert.equal(status.status, 200);
  assert.equal(status.body.data.isActive, false);
});

test('contact messages and newsletter subscriptions persist with validation', async () => {
  const contact = await request('/contact', {
    method: 'POST',
    body: {
      name: 'Postman Contact',
      email: 'contact@example.com',
      department: 'Private Acquisitions',
      message: 'Please contact me about your available residences.',
    },
  });
  assert.equal(contact.status, 201);
  assert.equal(contact.body.data.email, 'contact@example.com');

  const invalidContact = await request('/contact', {
    method: 'POST',
    body: { name: 'No', email: 'invalid', department: 'Unknown', message: 'Too short' },
  });
  assert.equal(invalidContact.status, 400);

  const firstSubscription = await request('/contact/newsletter', {
    method: 'POST',
    body: { email: 'dispatch@example.com' },
  });
  const duplicateSubscription = await request('/contact/newsletter', {
    method: 'POST',
    body: { email: 'DISPATCH@example.com' },
  });
  assert.equal(firstSubscription.status, 200);
  assert.equal(firstSubscription.body.data.subscribed, true);
  assert.equal(duplicateSubscription.body.data.subscribed, false);
});
