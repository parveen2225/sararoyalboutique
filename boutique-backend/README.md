# Boutique Backend

Express + MongoDB REST API for the boutique frontend.

## Run

```bash
npm install
npm run seed
npm run dev
```

Server runs on `http://localhost:5000` by default.

## Main Endpoints

- `GET /api/health`
- `POST /api/auth/login`
- `POST /api/auth/signup`
- `GET /api/admin/state`
- `PUT /api/admin/state`
- `GET /api/collections`
- `POST /api/collections`
- `PUT /api/collections/:id`
- `DELETE /api/collections/:id`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`
- `GET /api/services`
- `GET /api/services/:id`
- `POST /api/services`
- `PUT /api/services/:id`
- `DELETE /api/services/:id`

Data is stored in MongoDB. Configure the database in `.env`:

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/boutique_app
JWT_SECRET=change-this-secret
```
