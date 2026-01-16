# Property Agent App

This is a full-stack Property Agent application built with **Node.js + Express** (backend) and **Vue 3 + Tailwind** (frontend).
The backend stores data in memory and provides CRUD APIs for managing property agents.

---

## Backend

### Installation

```
cd backend
npm install
```

### Running

```
npm run dev
```

Backend runs on **[http://localhost:3000](http://localhost:3000)**. Make sure to set your frontend origin in `.env`:

```
FRONTEND_ORIGIN=http://localhost:5173
```

### API Endpoints

* **GET** `/api/agents` → Get all agents
* **GET** `/api/agents/:id` → Get a single agent by ID
* **POST** `/api/agents` → Create a new agent

  * Body: `{ firstName, lastName, email, mobileNumber }`
* **PUT** `/api/agents/:id` → Update an existing agent

  * Body: `{ firstName, lastName, email, mobileNumber }`
* **DELETE** `/api/agents/:id` → Delete an agent

---

## Frontend

### Installation

```
cd frontend
npm install
```

### Running

```
npm run dev
```

Frontend runs on **[http://localhost:5173](http://localhost:5173)**.
Set backend URL in `.env`:

```
VITE_API_URL=http://localhost:3000
```