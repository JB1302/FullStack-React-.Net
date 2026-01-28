# FullStack Mini E-Commerce (React + .NET)

[![Status](https://img.shields.io/badge/status-in%20development-blue)](./)
[![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?logo=dotnet&logoColor=white)](./server)
[![ASP.NET Core](https://img.shields.io/badge/ASP.NET%20Core-Web%20API-512BD4?logo=dotnet&logoColor=white)](./server)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](./client)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](./client)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](./client)
[![License](https://img.shields.io/badge/license-MIT-green)](./LICENSE)
[![Last Commit](https://img.shields.io/github/last-commit/JB1302/FullStack-React-.Net)](https://github.com/JB1302/FullStack-React-.Net/commits/main)
[![Repo Size](https://img.shields.io/github/repo-size/JB1302/FullStack-React-.Net)](https://github.com/JB1302/FullStack-React-.Net)

A **full-stack mini e-commerce** built for **real, progressive learning**.  
The goal is to practice professional web development patterns: **clear separation of concerns**, **strong typing**, and **clean API contracts** between **React** and **ASP.NET Core**.

---

## Table of Contents

- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Run Locally](#run-locally)
- [API](#api)
- [Frontend](#frontend)
- [Project Structure](#project-structure)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Features

### Current

- Product listing with:
  - Category filter
  - Text search
  - Pagination
  - URL-synced state (`?page=...&cat=...&q=...`)
- Product detail page:
  - Reads `id` from route
  - Fetches product data from backend
  - Handles loading/error states
- Shopping cart state (Context API)
- Backend API (ASP.NET Core Web API) with Swagger/OpenAPI
- Frontend ↔ Backend integration via HTTP (`fetch`)

### Why this matters (learning focus)

- No “magic” frameworks hiding responsibilities
- Explicit contracts (DTOs / TypeScript types)
- Debuggable, scalable structure that maps to real-world jobs

---

## Architecture

- **Client (React)**: UI, routing, view state, user interactions
- **Server (.NET Web API)**: REST endpoints, business rules, data source (currently in-memory; DB is next)

Communication is done through **REST**:

- `GET /api/products`
- `GET /api/products/{id}`

---

## Tech Stack

### Frontend

- React + TypeScript
- Vite
- React Router
- Bootstrap

### Backend

- .NET 8
- ASP.NET Core Web API (Controllers)
- Swagger / OpenAPI
- CORS (local development)

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended)
- **.NET SDK 8**
- (Optional) Visual Studio 2022 or VS Code

### Run Locally

#### 1) Backend (API)

From the `server` folder (or using Visual Studio Run):

```bash
cd server
dotnet run
```

Swagger should be available at:

- `https://localhost:{PORT}/swagger`

> Tip: Your terminal output shows the exact ports for HTTP/HTTPS.

#### 2) Frontend (Client)

```bash
cd client
npm install
npm run dev
```

Vite should run at:

- `http://localhost:5173`

---

## API

### Endpoints

- `GET /api/products` — list products
- `GET /api/products/{id}` — product detail

### Example Response (Product)

```json
{
	"id": "gpu-rtx4060",
	"name": "GeForce RTX 4060 8GB",
	"brand": "NVIDIA",
	"price": 189000,
	"stock": 8,
	"category": "GPU",
	"imageUrl": "https://..."
}
```

---

## Frontend

### Product Type (TypeScript)

```ts
export type Product = {
	id: string;
	name: string;
	brand: string;
	price: number;
	stock: number;
	category: "GPU" | "CPU" | "RAM" | "SSD" | "PSU";
	imageUrl?: string;
};
```

### API Client Example

```ts
export async function getProducts(): Promise<Product[]> {
	const res = await fetch(`${API_URL}/api/Products`);
	if (!res.ok) throw new Error(`HTTP ${res.status}`);
	return res.json();
}
```

---

## Project Structure

```
FullStackProject/
├── client/                 # React + TypeScript (Vite)
│   └── src/
│       ├── api/            # API clients (fetch wrappers)
│       ├── components/     # Reusable UI components
│       ├── context/        # Cart context
│       ├── pages/          # Route pages
│       └── types/          # Domain types (Product, etc.)
└── server/                 # ASP.NET Core Web API
    └── MiniEcommerce.Api/
        ├── Controllers/
        ├── Dtos/
        └── Program.cs
```

---

## Roadmap

- [ ] Replace in-memory data with **SQL Server**
- [ ] Add **Entity Framework Core**
- [ ] Persistent cart (DB-backed)
- [ ] Authentication / authorization
- [ ] Validation, error handling, and logging
- [ ] Unified deployment (serve React build from .NET)

---

## Contributing

This is currently a learning-focused project. Suggestions and improvements are welcome:

1. Fork the repository
2. Create a feature branch
3. Open a pull request describing changes and rationale

---

## License

MIT — see [LICENSE](./LICENSE).

---

### Notes

If you see path warnings in Vite related to `#` characters, prefer folder names like `CSharp` instead of `C#` on Windows.
