# PlannerOS

> **Professional Event Planning Platform for Agencies**

A comprehensive B2B SaaS platform for event planners to manage their entire workflow - from client leads to vendor management, proposals, invoices, and day-of execution.

---

## ✨ Key Features

### For Planners
- **Event Management** - Create and manage multi-function events (weddings, corporate, etc.)
- **Client Leads** - Import leads, track conversion, manage contacts
- **Vendor Showroom** - Browse and book vendors by category
- **Proposals** - Create proposals with event timeline/runsheet, version tracking
- **Invoices** - Generate invoices, track payments, send reminders
- **Task Management** - Event-specific checklists and tasks
- **Budget Tracking** - Category-wise budget management

### For Vendors
- **Booking Requests** - View and respond to planner requests
- **Dashboard** - Track earnings and upcoming bookings
- **Profile Management** - Showcase services and portfolio

### For Admins
- **Platform Overview** - Stats, recent activity, system health
- **User Management** - Manage planners and vendors

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Shadcn/UI |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth + Custom Mock Auth |
| Deployment | Vercel |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd planner-os

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Planner | planner@test.com | password123 |
| Vendor | vendor@test.com | password123 |
| Admin | admin@test.com | password123 |

---

## 📁 Project Structure

```
planner-os/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Login/signup pages
│   ├── (dashboard)/       # Planner dashboard routes
│   │   └── planner/       # /planner/* pages
│   ├── (showroom)/        # Vendor showroom
│   ├── (client)/          # Client-facing pages (proposals)
│   ├── admin/             # Admin portal
│   └── vendor/            # Vendor dashboard
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── layout/           # Layout wrappers
│   └── [feature]/        # Feature-specific components
├── lib/                   # Core logic
│   ├── stores/           # In-memory data stores
│   ├── repositories/     # Data access layer
│   ├── types/            # TypeScript types
│   └── mock-data/        # Mock data
├── actions/              # Server actions
├── docs/                 # Documentation
└── types/                # Global type definitions
```

---

## 🔑 Key Routes

### Planner Dashboard
| Route | Description |
|-------|-------------|
| `/planner` | Dashboard home |
| `/planner/events` | Event list |
| `/planner/events/[id]` | Event details |
| `/planner/proposals` | Manage proposals |
| `/planner/invoices` | Manage invoices |
| `/planner/leads` | Client leads |
| `/planner/tasks` | Task management |

### Vendor Portal
| Route | Description |
|-------|-------------|
| `/vendor` | Vendor dashboard |
| `/vendor/bookings` | Booking requests |

### Showroom
| Route | Description |
|-------|-------------|
| `/showroom` | Browse vendors |
| `/showroom/browse/[category]` | Category view |
| `/showroom/vendor/[id]` | Vendor profile |

### Admin
| Route | Description |
|-------|-------------|
| `/admin` | Admin dashboard |
| `/admin/planners` | Manage planners |
| `/admin/vendors` | Manage vendors |

---

## 📄 Documentation

- [Architecture](./ARCHITECTURE.md) - System architecture and design
- [Domain Knowledge](./docs/planning/DOMAIN_KNOWLEDGE.md) - Event planning domain concepts
- [System Design](./docs/system_design.md) - Technical design decisions

---

## 🧪 Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

---

## 📝 License

Proprietary - All rights reserved
