# EstateHub

EstateHub is an India-focused MERN real-estate platform using React, Express, MongoDB, and Node.js. Prices are displayed in INR and the demo portfolio uses Indian property markets.

## Project Structure

```text
E-State/
├── frontend/   # React + Vite + Tailwind CSS + Redux Toolkit client
└── backend/    # Node.js + Express + MongoDB + Mongoose REST API
```

## Local Setup

1. Install frontend dependencies with `npm --prefix frontend install`.
2. Install backend dependencies with `npm --prefix backend install`.
3. Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_BASE_URL` if the API is not at `http://localhost:5000/api`.
4. Copy `backend/.env.example` to `backend/.env`. Set `MONGODB_URI` for MongoDB, set a long, unique `JWT_SECRET`, and set `CLIENT_URL=http://localhost:5173`.
5. Seed the local database with `npm --prefix backend run seed`.
6. Start the API with `npm --prefix backend run dev` and the frontend with `npm --prefix frontend run dev` in separate terminals.
7. Vercel live link- https://e-state-seven.vercel.app/

Open the Vite URL printed in the frontend terminal, normally `http://localhost:5173`.

MongoDB stores users, properties, wishlists, inquiries, and contact records. Uploaded profile and property images are saved under `backend/uploads` and served from `/uploads`; persistent image storage should be retained in deployment.

The seed command is destructive: it clears existing users, properties, wishlists, and inquiries before inserting demo data. The default demo password is `anything`; set `SEED_DEMO_PASSWORD` in `backend/.env` before seeding to choose another password. Demo accounts include `buyer@estatehub.com`, `owner@estatehub.com`, and `admin@estatehub.com`.

## Configuration

Frontend variables belong in `frontend/.env` and are exposed to browser code only when prefixed with `VITE_`. Never put passwords, JWT secrets, cookie secrets, or database paths in frontend variables.

Backend variables are documented in `backend/.env.example`:

- `PORT`: API port, default `5000`.
- `CLIENT_URL`: allowed frontend origins; comma-separated origins are supported.
- `MONGODB_URI`: MongoDB connection string, default `mongodb://127.0.0.1:27017/estatehub`.
- `JWT_SECRET` and `JWT_EXPIRES_IN`: signing configuration for the HTTP-only session cookie.
- `COOKIE_SAME_SITE`: use `lax` locally. For HTTPS deployments on separate sites, use `none`; production cookies are marked `Secure` automatically.
- `SEED_DEMO_PASSWORD`: optional seed-account password.

Authentication uses an HTTP-only `estatehub_token` cookie. The frontend Axios client sends credentialed requests and does not store bearer tokens in localStorage. Production frontend and API origins must be listed correctly in `CLIENT_URL` and `VITE_API_BASE_URL`.

## API and Checks

- `npm --prefix backend run test:api`: HTTP integration tests using MongoDB Memory Server.
- `npm --prefix frontend run build`: production frontend build.
- `npm --prefix backend run seed`: reset and populate the configured MongoDB database.
- `backend/postman/EstateHub.postman_collection.json`: importable Postman requests. Seed the database before using demo login requests.

The REST API is mounted at `/api`; `GET /api/health` is the health check. Property filters, sort order, and pagination are applied by the server. Image uploads accept up to eight JPEG, PNG, or WebP files, each up to 5 MB. Contact messages and newsletter subscriptions are stored in MongoDB; email delivery is not configured.

## Production Deployment

1. Build the frontend with `npm --prefix frontend run build` and serve the generated `frontend/dist/` directory from a static host or web server (e.g. Vercel/Netlify with root directory `frontend`).
2. Deploy the backend with Node.js 22.5 or newer (with root directory `backend`) and install its production dependencies with `npm ci --omit=dev`.
3. Set backend production variables, including a strong `JWT_SECRET`, the public frontend origin in `CLIENT_URL`, and `COOKIE_SAME_SITE=none` when frontend and API are on separate HTTPS sites.
4. Set `VITE_API_BASE_URL` to the public HTTPS API base before building the frontend.
5. Use a persistent MongoDB connection with `MONGODB_URI` and attach persistent storage for `backend/uploads`.
6. Configure the platform to route API traffic to the backend port and serve `/uploads/*` from that backend. Ensure the proxy forwards HTTPS information so secure cookies work.
7. Run the seed command only when intentionally initializing or resetting the production database. Do not run it on every deployment.

The seed command initializes demo MongoDB documents. Production deployments should use a managed MongoDB database or persistent MongoDB instance.
