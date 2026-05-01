# TablePoint - The Visual & Contactless Restaurant Ecosystem

TablePoint is a comprehensive SaaS solution that replaces physical menus with an interactive, real-time ordering system. It bridges the gap between the customer's phone and the kitchen's workflow through a visual floor-plan dashboard, emphasizing Safety, Precision, and Speed.

## 🚀 Features

### Customer Interface (Web App)
- **Zero-download access**: Instant access via QR Code
- **Visual Menu**: High-fidelity images with dietary filters (Vegan, GF)
- **Real-time Order Tracking**: Live status updates from kitchen
- **Safety Zone Toggle**: Contactless delivery option
- **Payment Integration**: Apple Pay, Google Pay, and Stripe

### Kitchen/Server Dashboard (Tablet App)
- **Visual Floor Plan**: Color-coded table status system
- **Order Management**: Kanban-style ticket system for chefs
- **Safe-Drop Notifications**: One-tap customer notifications
- **Real-time Updates**: Instant order status changes

### Admin/Owner Portal (Desktop)
- **Menu Builder**: Drag-and-drop menu management
- **Analytics**: Table performance, dish popularity, peak hours
- **QR Generator**: Unique QR codes for every table
- **Staff Management**: Role-based access control

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS with modern UI components
- **Backend**: Node.js with Supabase
- **Database**: PostgreSQL with real-time subscriptions
- **Real-time**: Supabase WebSockets
- **Payments**: Stripe integration
- **Charts**: Recharts for analytics

### Database Schema
- Restaurants, Tables, Menu Categories, Menu Items
- Orders, Order Items, Order Status Timeline
- Staff management with role-based access
- Real-time subscriptions for live updates

## 📱 The Three Core Interfaces

### 1. Customer Menu (`/menu?table_id=101`)
Mobile-first responsive design with:
- Visual menu cards with images
- Dietary preference filters
- Real-time cart management
- Contactless delivery options
- Integrated payment processing

### 2. Kitchen Dashboard (`/kitchen`)
Tablet-optimized interface featuring:
- Interactive floor plan visualization
- Color-coded table status system
- Kanban board for order management
- One-tap safe drop confirmations
- Real-time order updates

### 3. Admin Portal (`/admin`)
Desktop management dashboard with:
- Drag-and-drop menu builder
- Table configuration and QR generation
- Comprehensive analytics dashboard
- Staff role management
- Revenue and performance metrics

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- Stripe account (for payments)

### Installation

1. **Clone and install dependencies**
```bash
git clone <repository-url>
cd tablePoint
npm install
```

2. **Environment Setup**
```bash
cp .env.example .env.local
```

Configure your environment variables:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
STRIPE_PUBLIC_KEY=your_stripe_public_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

3. **Database Setup**
```bash
# Apply the database schema
supabase db push
```

4. **Run Development Server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📊 Database Schema

The application uses a comprehensive PostgreSQL schema with:
- **Restaurant Management**: Multi-tenant architecture
- **Table Management**: Visual positioning and status tracking
- **Menu System**: Categories, items, dietary tags
- **Order Processing**: Full order lifecycle with status tracking
- **Staff System**: Role-based permissions
- **Real-time Subscriptions**: Live updates across all interfaces

## 🔐 Safety Protocol (USP)

TablePoint's unique selling proposition is the contactless delivery system:

1. **Preparation**: Chef marks order as "Ready"
2. **Notification**: Customer receives delivery alert
3. **Handshake**: Server places food without verbal interruption
4. **Confirmation**: Customer confirms receipt on their phone

## 📈 Business Model

- **Subscription**: $49/month per restaurant
- **Commission**: 0.5% per transaction (optional)
- **Hardware**: Optional tablets and QR stands

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Manual Deployment
```bash
npm run build
npm start
```

## 📱 Mobile Responsiveness

All interfaces are optimized for their target devices:
- **Customer Interface**: Mobile-first responsive design
- **Kitchen Dashboard**: Tablet-optimized landscape layout
- **Admin Portal**: Desktop-focused management interface

## 🔧 Development

### Project Structure
```
src/
├── app/                 # Next.js app router
│   ├── menu/           # Customer interface
│   ├── kitchen/        # Kitchen dashboard
│   └── admin/          # Admin portal
├── components/         # Reusable UI components
│   ├── customer/       # Customer-facing components
│   ├── kitchen/        # Kitchen dashboard components
│   └── admin/          # Admin portal components
├── lib/               # Utilities and configurations
└── supabase/          # Database schema and migrations
```

### Key Technologies
- **Next.js 16**: Latest with App Router and Turbopack
- **TypeScript**: Full type safety across the application
- **Tailwind CSS**: Modern utility-first styling
- **Supabase**: Backend-as-a-Service with real-time capabilities
- **Recharts**: Interactive data visualization
- **Lucide React**: Modern icon library

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common issues

---

**TablePoint** - Transforming restaurant dining through technology and safety.
