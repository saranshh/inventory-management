# InventoryX: Inventory & Order Management System

InventoryX is a production-ready, containerized full-stack Inventory & Order Management System. It allows businesses to coordinate products, maintain a directory of clients, register sales orders with automatic price calculations, track real-time stock deductions, and view critical low-stock metrics via an interactive dashboard.

---

## Key Features

* **Overview Dashboard**: Display total metrics (Products, Customers, Orders) and automatic warnings for low-stock products (items with $< 5$ units in stock).
* **Product Inventory Management**: Complete CRUD operations for products (Add, View, Update, and Delete) with strict validation enforcing unique SKUs and non-negative stock numbers.
* **Customer Directory**: Add, list, and delete client accounts with email uniqueness checking.
* **Order Placement & Cart Wizard**: 
  - Register purchase orders containing multiple items in a single transaction.
  - Automatically query live prices and calculate order totals in real-time.
  - Automatically deduct available product inventory when an order is placed.
  - Prevent checkouts if stock is insufficient.
  - Cancel/delete orders to automatically return allocations back to stock.
* **Modern Light-Mode Design**: Fully responsive, clean card-based layout featuring smooth micro-animations, glassmorphic headers, and right-aligned floating toast alerts.
* **Custom React Modals**: Completely replaces native browser alert and confirmation popups with elegant React overlays.

---

## Technology Stack

* **Frontend**: React (JavaScript), Vite, Vanilla CSS.
* **Backend**: Python, FastAPI, SQLAlchemy ORM.
* **Database**: PostgreSQL (Neon Cloud / Remote compatibility).
* **Containerization**: Docker, Docker Compose, Nginx (for serving static React assets).

---

## Project Structure

```
├── backend/
│   ├── app/
│   │   ├── crud.py        # Database operations & business logic rules
│   │   ├── database.py    # Database connector utilizing python-dotenv
│   │   ├── main.py        # FastAPI routing and CORS middleware setup
│   │   ├── models.py      # SQLAlchemy schema mappings
│   │   └── schemas.py     # Pydantic validation schemas
│   ├── Dockerfile         # Python slim production-ready image
│   └── requirements.txt   # Backend requirements (uvicorn, fastapi, pydantic, etc.)
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Customers.jsx
│   │   │   └── Orders.jsx
│   │   ├── App.jsx        # Main application component & API hooks
│   │   ├── index.css      # Premium light mode styling system
│   │   └── main.jsx
│   ├── Dockerfile         # Multi-stage Docker build (Node + Nginx)
│   └── nginx.conf         # Nginx reverse proxy configuration
│
├── docker-compose.yml     # Service orchestration configuration
└── README.md              # Main project documentation
```

---

## Environment Configuration

Separate environment files are configured under `/backend` and `/frontend` directories:

### Backend Configuration (`backend/.env`)
Create a `.env` file inside the `backend/` folder:
```env
DB_URL=postgresql://<username>:<password>@<host>/<database>?sslmode=require
```

### Frontend Configuration (`frontend/.env`)
Create a `.env` file inside the `frontend/` folder:
```env
VITE_API_URL=http://localhost:8000
```

---

## Running with Docker

Make sure ports `8000` (backend) and `5173` (frontend) are free on your host machine, then run:

```bash
# Start the orchestration stack in detached mode
docker compose up --build -d
```

### Deployed Services
- **Frontend App**: [http://localhost:5173](http://localhost:5173)
- **Backend Swagger API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

---

## Local Development (Without Docker)

### 1. Launch FastAPI Backend
```bash
cd backend
python3 -m pip install -r requirements.txt
python3 -m uvicorn app.main:app --reload
```
The backend server starts on [http://localhost:8000](http://localhost:8000).

### 2. Launch Vite Frontend SPA
```bash
cd frontend
npm install
npm run dev
```
The frontend application starts on [http://localhost:5173](http://localhost:5173).
