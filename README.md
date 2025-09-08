# Rent My Place - Mobile-First Property Rental App

A modern, responsive React web application for property rental management with authentication, application forms, and analytics dashboard. Built with React, TypeScript, Firebase, and Tailwind CSS.

## 🚀 Features

### Public Features
- ✅ **Landing + Property Search**: Advanced filtering by city, price range, beds, and baths
- ✅ **Responsive Design**: Mobile-first approach with smooth animations
- ✅ **Property Cards**: Interactive cards with hover effects and micro-interactions
- ✅ **Search Results**: Results list with images, prices, and key property facts
- ✅ **Enter/Exit Animations**: Smooth card animations and hover states

### Authenticated Features
- ✅ **Auth + Protected Routes**: Firebase Auth with email/password sign-in/sign-up
- ✅ **Application Form**: Complete rental application with client-side validation
- ✅ **Owner/Leasing Dashboard**: Analytics cards, charts, and application management
- ✅ **Data Persistence**: Firebase Firestore for application storage
- ✅ **Route Protection**: Client-side route protection for authenticated features

### Technical Features
- ✅ **UX & Animations**: Mobile-first responsive design with page transitions
- ✅ **Micro-interactions**: Button hover effects, card animations, loading states
- ✅ **Data Visualization**: Interactive charts using Recharts
- ✅ **Form Validation**: Client-side validation with Zod and React Hook Form
- ✅ **Real-time Data**: Firebase Firestore integration

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Routing**: React Router v6 with protected routes
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Build Tool**: Vite

## ✅ Feature Completion Status

All required features have been implemented:

### 1. Landing + Property Search (Public) ✅
- Search bar with filters: City, Price range, Beds/baths
- Results list with image, price, key facts
- Enter/exit animations for cards, hover/tap micro-interactions
- **Data Source**: Option A - Using seed JSON data (6 sample properties)

### 2. Auth + Protected Routes ✅
- Sign-in / Sign-up pages with form validation
- Protected routes for Apply and Dashboard pages
- Client-side route protection
- **Auth Method**: Firebase Auth (email/password)

### 3. Application Form (Authenticated) ✅
- All required fields: Full name, Email, Phone, Monthly income, Move-in date, Selected property, Notes
- Client-side validation with friendly error states
- Form submission persists to Firebase Firestore
- **Datastore**: Firebase Firestore with 'applications' collection

### 4. Owner/Leasing Dashboard (Authenticated) ✅
- Summary cards: Applications (today/7d/30d), Total properties
- Charts: Applications per day (last 14 days), Average rent by city
- Applications table with search functionality
- Top properties by application count
- **Charts**: Using Recharts library

### 5. UX & Animations ✅
- Mobile-first, responsive design
- Multiple micro-interactions: Button hover effects, card animations, loading states
- Page transition animations using Framer Motion
- Smooth enter/exit animations throughout the app

## 📋 Setup Instructions

### Prerequisites
- Node.js 16+ 
- Firebase project with Auth and Firestore enabled

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd rent-my-place
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication with Email/Password provider
   - Enable Firestore Database
   - Copy your Firebase config

4. **Environment Setup**
   - Copy `.env.example` to `.env`
   - Add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
   ```

5. **Firestore Security Rules**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /applications/{document} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

## 🔥 Firebase Configuration

### Authentication Setup
1. Navigate to Authentication > Sign-in method
2. Enable Email/Password provider
3. Disable email verification for development

### Firestore Setup
1. Create Firestore database in test mode
2. Create `applications` collection (will be auto-created on first submission)
3. Apply security rules above

### Data Structure

**Applications Collection**
```typescript
{
  id: string;
  name: string;
  email: string;
  phone: string;
  income: number;
  move_in_date: string;
  property_id: string;
  notes?: string;
  created_at: string;
  user_id: string;
}
```

## 🎯 Key Features Implemented

### 1. Authentication System
- Firebase Auth with email/password
- Protected routes for authenticated users
- Automatic redirect to sign-in for protected pages
- User session management

### 2. Property Search
- Local JSON seed data with 6 sample properties
- Advanced filtering (city, price range, beds, baths)
- Real-time search results
- Responsive property cards with animations

### 3. Application Form
- Complete rental application with validation
- Form fields: name, email, phone, income, move-in date, property selection, notes
- Client-side validation with error states
- Firebase Firestore persistence
- Success animations and user feedback

### 4. Owner Dashboard
- Summary cards: applications today/7d/30d, total properties
- Interactive charts: applications per day, average rent by city
- Applications table with search functionality
- Top properties by application count
- Responsive design with smooth animations

### 5. UX & Animations
- Mobile-first responsive design
- Framer Motion page transitions
- Button hover effects and micro-interactions
- Loading states and empty state illustrations
- Smooth chart animations

## 🔧 Development Choices

### Technology Decisions
- **Data Source**: Local JSON file with 6 sample properties (Option A)
- **Authentication**: Firebase Auth with email/password (recommended option)
- **Database**: Firebase Firestore for application storage
- **Charts**: Recharts for interactive data visualization
- **Animations**: Framer Motion for smooth transitions and micro-interactions

### Authentication & Database
- **Firebase**: Chosen for quick setup, real-time capabilities, and built-in authentication
- **Firestore**: NoSQL document database for flexibility and real-time updates
- **Email/Password Auth**: Simple, reliable authentication method

### State Management
- **React Hooks**: useAuth hook for authentication state
- **Local State**: Component-level state for forms and UI
- **No Redux**: Application complexity doesn't warrant additional state management

### Styling & Animation
- **Tailwind CSS**: Utility-first CSS for rapid development
- **Framer Motion**: Powerful animation library for smooth transitions
- **Mobile-First**: Responsive design starting from mobile screens

### Form Handling
- **React Hook Form**: Performance-optimized forms with minimal re-renders
- **Zod**: TypeScript-first schema validation
- **Client-side Validation**: Immediate user feedback

## ⚖️ Tradeoffs & Assumptions

### Tradeoffs Made
1. **Local Property Data**: Used JSON file instead of Firestore for properties to simplify setup
2. **No Image Upload**: Used external image URLs for property photos
3. **Basic Charts**: Implemented essential charts without complex interactivity
4. **Email Only Auth**: Skipped social login providers for simplicity
5. **No Real-time Updates**: Dashboard data refreshes on page load only

### Assumptions
1. **Owner Role**: All authenticated users can view the dashboard (would need role-based access in production)
2. **Property Management**: Properties are managed statically (would need CRUD operations in production)
3. **Application Status**: No application status tracking (pending/approved/rejected)
4. **Single Tenant**: No multi-tenancy support

## 🚀 Production Considerations

### What would be done with one extra day:

1. **Enhanced Features**
   - Real-time dashboard updates with Firestore listeners
   - Application status management (pending/approved/rejected)
   - Email notifications for new applications
   - Advanced filtering and sorting on dashboard

2. **User Experience**
   - Image optimization and lazy loading
   - Skeleton loading states
   - Offline support with service workers
   - Toast notifications for user actions

3. **Technical Improvements**
   - Error boundary components
   - Comprehensive unit and integration tests
   - Performance optimization (code splitting, memoization)
   - SEO optimization and meta tags

4. **Security & Production**
   - Rate limiting for applications
   - Input sanitization and validation
   - Security headers and CSRF protection
   - Analytics and error tracking (Sentry, Google Analytics)

5. **Property Management**
   - Property CRUD operations for owners
   - Image upload and storage
   - Property availability calendar
   - Virtual tour integration

## 🧪 Testing

Run the development server and test:
- Property search with different filters
- User registration and authentication
- Application form submission
- Dashboard analytics and charts
- Responsive design on different screen sizes

## 📱 Mobile-First Design

The application is designed with mobile users in mind:
- Touch-friendly interface elements
- Optimized layouts for small screens
- Fast loading times
- Progressive web app capabilities ready

## 📄 License

This project is for demonstration purposes. All rights reserved.