# FabricateX — Complete Project Documentation

**Smart Fabrication Service Platform**
Version 2.0 | April 2026

---

## What is FabricateX?

FabricateX is a full-stack web platform for a fabrication manufacturing business. Customers can upload CAD design files, configure manufacturing options, get real-time cost estimates in Indian Rupees, place orders, track them through production stages, and download PDF quotations and invoices. Administrators manage the entire operation through a dedicated dashboard and a visual job kanban board.

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| React | 19.x | UI framework |
| Vite | 8.x | Build tool and dev server |
| React Router DOM | 7.x | Client-side routing |
| @react-three/fiber | 9.x | 3D WebGL rendering engine |
| @react-three/drei | 10.x | 3D orbit controls and helpers |
| three.js | 0.183.x | STL file loader and WebGL |
| Recharts | 3.x | Admin revenue bar charts |
| jsPDF | latest | PDF generation for quotes and invoices |
| jspdf-autotable | latest | Table rendering inside PDFs |
| Axios | 1.x | HTTP client with JWT interceptor |
| Lucide React | latest | Icon library |
| React Toastify | 11.x | Toast notifications |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| Node.js | 22.x | JavaScript runtime |
| Express.js | 4.x | REST API framework |
| PostgreSQL | 18.x | Relational database |
| pg (node-postgres) | 8.x | PostgreSQL client for Node |
| bcryptjs | 2.x | Password hashing (10 salt rounds) |
| jsonwebtoken | 9.x | JWT token generation and verification |
| multer | 1.x | CAD file upload handling |
| nodemailer | 6.x | Order confirmation and contact emails |
| dotenv | 16.x | Environment variable management |
| cors | 2.x | Cross-origin request handling |
| nodemon | 3.x | Auto-restart during development |

---

## Project Structure

```
FabricateX/
├── src/
│   ├── api/
│   │   └── axios.js              # Axios instance — auto-attaches JWT to every request
│   ├── components/
│   │   ├── Navbar.jsx            # Fixed responsive navbar with scroll effect
│   │   ├── Footer.jsx            # Footer with links, contact info, social icons
│   │   └── ProtectedRoute.jsx    # Route guard for auth and admin-only pages
│   ├── context/
│   │   └── AuthContext.jsx       # Global state, all API calls, localStorage fallback
│   ├── pages/
│   │   ├── Home.jsx              # Landing page with hero, stats, services, steps, CTA
│   │   ├── Services.jsx          # Detailed manufacturing services and finishing options
│   │   ├── Estimator.jsx         # Cost estimator, file upload, 3D viewer, PDF quote
│   │   ├── Orders.jsx            # Customer order list with tracker and PDF buttons
│   │   ├── Profile.jsx           # User profile, account info, order history
│   │   ├── Admin.jsx             # Admin dashboard with 5 tabs + kanban link
│   │   ├── Kanban.jsx            # Drag-and-drop job status board for admin
│   │   ├── Login.jsx             # Login with demo credential quick-fill buttons
│   │   ├── Register.jsx          # Customer self-registration
│   │   ├── About.jsx             # Company info, team, values, stats
│   │   └── Contact.jsx           # Contact form, FAQ, live chat placeholder
│   ├── utils/
│   │   └── generatePDF.js        # jsPDF functions for Quote PDF and Invoice PDF
│   ├── styles/
│   │   └── main.css              # Full design system — CSS variables, all components
│   ├── App.jsx                   # All route definitions
│   └── main.jsx                  # React entry point
│
├── backend/
│   ├── middleware/
│   │   └── auth.js               # JWT verify middleware + admin role check
│   ├── routes/
│   │   ├── auth.js               # /api/auth — register, login, me
│   │   ├── orders.js             # /api/orders — place, get mine, get all, update status
│   │   ├── materials.js          # /api/materials — get all, update price
│   │   ├── admin.js              # /api/admin — stats, users list
│   │   ├── contact.js            # /api/contact — save message, email admin
│   │   └── upload.js             # /api/upload — CAD file upload to disk
│   ├── utils/
│   │   └── mailer.js             # Nodemailer — order confirmation email template
│   ├── uploads/                  # Uploaded CAD files stored here
│   ├── db.js                     # PostgreSQL pool connection
│   ├── schema.sql                # DB schema + seed data (admin user + materials)
│   ├── server.js                 # Express app entry point
│   └── .env                      # Environment variables (DB, JWT, email)
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── PROJECT_DOCUMENTATION.md      # This file
├── package.json
└── vite.config.js
```

---

## Database Schema

### Table: users
| Column | Type | Notes |
|---|---|---|
| id | SERIAL PK | Auto-increment |
| name | VARCHAR(100) | Full name |
| email | VARCHAR(150) UNIQUE | Login email |
| password | VARCHAR(255) | bcrypt hashed, never plain text |
| role | VARCHAR(20) | `customer` or `admin` |
| joined | DATE | Registration date |
| created_at | TIMESTAMP | Auto |

### Table: materials
| Column | Type | Notes |
|---|---|---|
| id | SERIAL PK | Auto-increment |
| name | VARCHAR(100) | Material name |
| price_per_kg | NUMERIC(10,2) | Editable by admin |
| density | NUMERIC(6,3) | g/cm³ |
| tensile | VARCHAR(50) | Tensile strength |
| hardness | VARCHAR(50) | Hardness rating |
| updated_at | TIMESTAMP | Last price update |

### Table: orders
| Column | Type | Notes |
|---|---|---|
| id | VARCHAR(20) PK | e.g. FX-001 |
| user_id | INTEGER FK | References users.id |
| material | VARCHAR(100) | Selected material |
| process | VARCHAR(100) | Manufacturing process |
| finish | VARCHAR(100) | Surface finish |
| size | VARCHAR(100) | Part size category |
| complexity | VARCHAR(50) | Complexity level |
| quantity | INTEGER | Number of pieces |
| material_cost | NUMERIC(12,2) | In INR |
| process_cost | NUMERIC(12,2) | In INR |
| labor_cost | NUMERIC(12,2) | In INR |
| finish_cost | NUMERIC(12,2) | In INR |
| total_cost | NUMERIC(12,2) | In INR |
| delivery_days | INTEGER | Estimated days |
| file_name | VARCHAR(255) | Uploaded file name |
| status | VARCHAR(50) | Current stage |
| date | DATE | Order date |
| created_at | TIMESTAMP | Auto |

### Table: contact_messages
| Column | Type | Notes |
|---|---|---|
| id | SERIAL PK | Auto-increment |
| name | VARCHAR(100) | Sender name |
| email | VARCHAR(150) | Sender email |
| phone | VARCHAR(30) | Optional |
| subject | VARCHAR(100) | Topic |
| message | TEXT | Full message |
| created_at | TIMESTAMP | Auto |

---

## API Endpoints

### Auth — /api/auth
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Register new customer, returns JWT |
| POST | /api/auth/login | Public | Login, returns JWT + user object |
| GET | /api/auth/me | Bearer token | Get current logged-in user |

### Orders — /api/orders
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/orders | Customer | Place order, triggers confirmation email |
| GET | /api/orders/my | Customer | Get current user's orders |
| GET | /api/orders/all | Admin only | Get all orders with user info |
| PATCH | /api/orders/:id/status | Admin only | Update order status |

### Materials — /api/materials
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | /api/materials | Public | Get all materials with pricing |
| PATCH | /api/materials/:id | Admin only | Update material price per kg |

### Admin — /api/admin
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | /api/admin/stats | Admin only | Revenue, orders, users, monthly chart data |
| GET | /api/admin/users | Admin only | All users with order counts |

### Contact — /api/contact
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/contact | Public | Save message to DB + email admin |
| GET | /api/contact | Admin only | Get all contact messages |

### Upload — /api/upload
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/upload | Customer | Upload CAD file (max 50MB) |

---

## Features — Detailed Explanation

---

### 1. User Authentication System

**How it works:**
- Customers register via `/register` — name, email, password. Password is hashed with bcrypt (10 rounds) before storing in PostgreSQL. A JWT token is returned and stored in localStorage.
- Login via `/login` — bcrypt compares the submitted password against the stored hash. On success, a JWT with 7-day expiry is issued.
- Every API request attaches the JWT via an Axios interceptor in `axios.js`. The backend `auth.js` middleware verifies the token on protected routes.
- Admin-only routes check `req.user.role === "admin"` after JWT verification.
- `ProtectedRoute.jsx` guards frontend routes — unauthenticated users are redirected to `/login`, non-admins trying to access `/admin` or `/kanban` are redirected to `/`.
- Signup is for customers only. Admin accounts are created directly in the database.
- The login page has quick-fill buttons for Admin and Customer demo accounts.
- Offline fallback: if the backend is unreachable, the app falls back to localStorage-based auth with the same demo credentials.

**Demo credentials:**
- Admin: `admin@fabricatex.com` / `admin123`
- Customer: `customer@example.com` / `customer123`

---

### 2. Advanced Cost Estimator

**How it works:**
- Located at `/estimator`. Customers configure their part across 4 steps.
- Step 1: Upload design file (STL, STEP, DXF, DWG, PDF).
- Step 2: Select material from 5 options — each has a base price per kg and density.
- Step 3: Select manufacturing process — each has a labor rate per hour and cost multiplier.
- Step 4: Choose part size (4 categories with weight and size factors), complexity (4 levels with multipliers), surface finish (6 options with fixed costs), and quantity.
- Cost formula (all in INR, converted from USD base rates at 83x):
  - Material Cost = basePrice × weight × sizeFactor × quantity × 83
  - Process Cost = laborRate × multiplier × complexityFactor × sizeFactor × quantity × 83
  - Labor Cost = laborRate × complexityFactor × quantity × 83
  - Finish Cost = finishCost × quantity × 83
  - Total = max(sum of above, minCost × quantity × 83)
- All costs update in real time as the user changes any option — no submit button needed.
- Delivery time is calculated from process type, complexity factor, and quantity.
- The quote panel on the right shows a live breakdown with a "Live" animated badge.

---

### 3. CAD File Upload and 3D Preview

**How it works:**
- The file upload zone in the Estimator supports drag-and-drop or click-to-browse.
- Accepted formats: STL, STEP, STP, DXF, DWG, PDF.
- STL files: a live 3D viewer renders using `@react-three/fiber` + `STLLoader` from three.js. The user can rotate, zoom, and pan the model with orbit controls.
- Non-STL files (STEP, DXF, DWG, PDF): a preview card shows the file type icon, name, and a note that the file will be reviewed by engineers.
- When an order is placed, the file name is saved with the order. The backend `/api/upload` route stores the actual file on disk using multer with a 50MB limit.

---

### 4. Order Placement System

**How it works:**
- After configuring the part and reviewing the quote, the customer clicks "Place Order".
- If not logged in, they are redirected to `/login` and returned after authentication.
- The order is posted to `/api/orders` with all cost fields, material, process, finish, size, complexity, quantity, delivery days, and file name.
- The backend generates a sequential order ID (FX-001, FX-002, ...), saves to PostgreSQL, and triggers a confirmation email via nodemailer.
- The customer is redirected to `/orders` after 2 seconds with a success toast.
- Offline fallback: orders are saved to localStorage with the same structure if the backend is unreachable.

---

### 5. Order Tracking System

**How it works:**
- Located at `/orders` (protected, customers only).
- Fetches the current user's orders from `/api/orders/my`.
- Each order card shows: order ID, date, file name, material, process, quantity, delivery window, total cost in ₹, and current status with color coding.
- A 6-stage visual progress tracker shows the order's journey:
  `Order Received → Design Review → Manufacturing → Quality Check → Shipped → Delivered`
- Completed stages are highlighted in blue, the current stage is filled solid, future stages are grey.
- Each order card has PDF action buttons (see PDF section below).

---

### 6. PDF Quotation and Invoice Generation

**How it works:**
- Built using jsPDF and jspdf-autotable in `src/utils/generatePDF.js`.
- Two functions: `generateQuotePDF(order)` and `generateInvoicePDF(order)`.

**Quote PDF:**
- Triggered from the Estimator ("Download Quote" button) and from every order card in My Orders.
- Contains: FabricateX branded header (blue), quotation badge, quote meta (ID, date, file, delivery), part configuration table, cost breakdown table with all 4 components, GST disclaimer note, terms and conditions (4 points), branded footer.
- Saved as `FabricateX_Quote_[ID].pdf`.

**Invoice PDF:**
- Triggered from order cards with status "Shipped" or "Delivered", and from the Kanban board.
- Contains: FabricateX branded header (green), GSTIN number, invoice number (INV-FX-001), invoice and due dates, line items table (material, manufacturing, labour, finishing), subtotal, GST at 18%, grand total, bank and UPI payment details, branded footer.
- GST-ready and India-specific (GSTIN, INR formatting, en-IN locale).
- Saved as `FabricateX_Invoice_[ID].pdf`.

---

### 7. Job Kanban Board (Admin)

**How it works:**
- Located at `/kanban` (protected, admin only).
- Accessible from the Admin Panel sidebar and the user dropdown in the navbar.
- Displays all orders across 6 columns matching the order stages, each with a distinct color.
- Each order is shown as a draggable card with: order ID, date, material, process, quantity, cost in ₹, and an Invoice PDF button.
- Drag and drop: admin drags a card from one column to another. On drop, the status is updated via `PATCH /api/orders/:id/status` and the UI updates immediately with a toast notification.
- Search bar filters cards across all columns by order ID, material, or process in real time.
- Responsive: 6 columns on desktop, 3 on tablet, 2 on mobile.

---

### 8. Admin Dashboard

**How it works:**
- Located at `/admin` (protected, admin only).
- 5 tabs in the sidebar:

**Dashboard tab:**
- 4 stat cards: Total Revenue (₹), Total Orders, Registered Users, Active Orders.
- Monthly revenue bar chart using Recharts — pulls real data from `/api/admin/stats` or shows sample data if backend is offline.
- Recent orders table showing the last 5 orders.

**Orders tab:**
- Full table of all orders with ID, date, material, process, quantity, cost, status.
- Inline status dropdown per order — admin selects a new status and it updates immediately via the API.

**Users tab:**
- Table of all registered users with ID, name, email, role badge, join date, and order count.

**Materials tab:**
- Table of all materials with price per kg, density, tensile strength, hardness.
- Inline edit button per material — admin clicks edit, types a new price, saves or cancels.
- Updates via `PATCH /api/materials/:id` and reflects immediately.

**Messages tab:**
- All contact form submissions from customers, loaded from `/api/contact`.
- Each message shows sender name, email, phone, subject badge, timestamp, message body, and a "Reply via Email" button that opens the default email client pre-filled.

---

### 9. User Profile

**How it works:**
- Located at `/profile` (protected).
- Two tabs: Profile and Orders.
- Profile tab shows account info (name, email, role, join date) in a grid, plus 3 stats: total orders, total spent in ₹, delivered count.
- Orders tab shows a compact order history list with material, process, quantity, date, cost, and status badge.
- Role badge shows "Administrator" (amber) or "Customer" (blue).

---

### 10. Contact Form with Admin Inbox

**How it works:**
- Located at `/contact`.
- Form fields: name, email, phone (optional), subject (dropdown), message.
- On submit, the message is posted to `/api/contact` which:
  1. Saves it to the `contact_messages` PostgreSQL table.
  2. Sends an email notification to the admin's configured email address with full message details and a reply-to header set to the sender's email.
- A success banner appears in the form after submission.
- A note below the form confirms the message was saved and emailed.
- All messages are visible in the Admin Dashboard under the Messages tab.
- Fallback: if the backend is offline, the form still shows success (message is logged to console).

---

### 11. Email Notifications

**How it works:**
- Configured via nodemailer in `backend/utils/mailer.js` using Gmail SMTP.
- Order confirmation email: sent automatically when a customer places an order. Contains a full HTML table with order ID, material, process, quantity, all cost components in ₹, and estimated delivery.
- Contact notification email: sent to the admin when a customer submits the contact form. Contains sender details, subject, message, and a reply-to header.
- Email credentials are stored in `.env` and never exposed to the frontend.


Two triggers send emails automatically:

1. Order Confirmation

When: customer places an order on /estimator
What happens: backend 
orders.js
 calls sendOrderConfirmation() from 
mailer.js
Who receives it: the customer's registered email
What it contains: order ID, material, process, quantity, full cost breakdown in ₹, estimated delivery days
Where to see it: customer's Gmail/email inbox with subject Order Confirmed: FX-001 — FabricateX
2. Contact Form Notification

When: anyone submits the contact form on /contact
What happens: backend 
contact.js
 sends an email to the admin
Who receives it: the email set in 
.env
 as EMAIL_USER
What it contains: sender name, email, phone, subject, message, timestamp
Where to see it: admin's Gmail inbox with subject [FabricateX] New message: ... from ...
---

### 12. Services Page

**How it works:**
- Located at `/services`.
- Detailed cards for all 5 manufacturing processes: CNC Machining, Laser Cutting, 3D Printing, Welding and Assembly, Sheet Metal Fabrication.
- Each card shows: process icon, lead time, description, 4 key features with checkmarks, compatible materials as chips, and a "Quote This Process" button linking to the Estimator.
- Surface finishing section below with 6 finishing options and descriptions.
- CTA section at the bottom.

---

### 13. Frontend Design System

**How it works:**
- All styles are in `src/styles/main.css` using CSS custom properties (variables) for consistent theming.
- Primary color: `#0d6efd` (industrial blue). Dark backgrounds: `#111827`. Clean white surfaces.
- Fixed navbar with blur backdrop, scroll shadow effect, active link highlighting, user dropdown with avatar, mobile hamburger menu.
- Responsive at 3 breakpoints: 900px (tablet), 768px (mobile), 480px (small mobile).
- All pages use the same layout system: `fx-container` (max 1200px), `fx-section` (5rem padding), `fx-form-card` (white card with border).
- Toast notifications for all user actions (order placed, status updated, message sent, errors).

---

## How to Run the Project

### Prerequisites
- Node.js 18 or higher
- PostgreSQL installed and running

### Step 1 — Create the database
```bash
psql -U postgres -c "CREATE DATABASE fabricatex;"
psql -U postgres -d fabricatex -f FabricateX/backend/schema.sql
```

### Step 2 — Configure backend environment
Edit `FabricateX/backend/.env`:
```
DB_PASSWORD=your_postgres_password
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_gmail_app_password
```

### Step 3 — Start the backend
```bash
cd FabricateX/backend
npm install
npm run dev
# Runs on http://localhost:5000
```

### Step 4 — Start the frontend
```bash
cd FabricateX
npm install
npm run dev
# Runs on http://localhost:5173
```

### Step 5 — Open in browser
Go to `http://localhost:5173`

---

## Demo Accounts

| Role | Email | Password | Access |
|---|---|---|---|
| Admin | admin@fabricatex.com | admin123 | Full admin dashboard, kanban, all orders |
| Customer | customer@example.com | customer123 | Estimator, orders, profile |

---

## Offline / Fallback Mode

If the backend is not running, the app automatically falls back to localStorage. All features remain functional — authentication, order placement, order tracking, material display — using in-memory state. This ensures the frontend is always demonstrable without a database connection.

---

## Pages and Routes Summary

| Route | Page | Access |
|---|---|---|
| / | Home | Public |
| /services | Services | Public |
| /estimator | Cost Estimator | Public (order requires login) |
| /about | About | Public |
| /contact | Contact | Public |
| /login | Login | Public |
| /register | Register | Public |
| /profile | User Profile | Logged in |
| /orders | My Orders | Logged in |
| /admin | Admin Dashboard | Admin only |
| /kanban | Job Kanban Board | Admin only |

---

## Known Limitations and Future Improvements

| Item | Status | Notes |
|---|---|---|
| STEP / DXF / DWG 3D preview | Partial | Shows file info card; full preview needs a WASM-based CAD viewer like occt-import-js |
| Live chat | Placeholder | Button exists; needs Tawk.to or WebSocket integration |
| Email delivery | Config required | Needs valid Gmail app password in .env |
| Payment gateway | Not implemented | Razorpay or Stripe integration recommended |
| Password reset | Not implemented | Forgot password email flow needed |
| User profile edit | Not implemented | Name and email update form |
| Client Feedback and Ratings | Not implemented | Post-delivery rating per order |
| Order and Enquiry Pipeline | Not implemented | Lead to quote to order pipeline view |
| Profitability Dashboard | Not implemented | Estimated vs actual cost comparison |
| On-time Delivery Analytics | Not implemented | Delay tracking and bottleneck analysis |
