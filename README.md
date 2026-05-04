# Mini SaaS Template Store

A full-stack mini SaaS template store built with React, Tailwind CSS, Node.js, Express, SQLite, and Knex.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Database: SQLite
- ORM / Query Builder: Knex
- Authentication: JWT
- HTTP Client: Axios

## Project Structure

- `client/` - React frontend
- `server/` - Node.js backend

## Setup Instructions

### Backend

1. Open a terminal in `server/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Seed the database:
   ```bash
   npm run seed
   ```
4. Start the backend server:
   ```bash
   npm run start
   ```

The backend will run on `http://localhost:4000`.

### Frontend

1. Open a terminal in `client/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend:
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`.

## Features

- User registration and login
- JWT authentication with secure password hashing
- Templates listing with search and category filter
- Add templates to favorites
- Favorites section for logged-in users
- Protected favorites route
- Responsive UI with Tailwind CSS

## Notes

- JWT secret is configured via `server/.env` or defaults to `supersecretkey`
- Seed data is inserted automatically if the templates table is empty

## Author

- Name: Prathisha
- Contact: github.com/prathisha71
