# WorkNovas Technologies Technologies - Staffing Platform

## Overview

WorkNovas Technologies Technologies is a modern staffing and recruitment platform specializing in technology talent placement. Built as a full-stack application, it serves as both a client-facing website and a business management system for a U.S.-India staffing company headquartered in Austin, TX. The platform facilitates three main user flows: employers seeking talent, candidates looking for opportunities, and career advisory services for professional development.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application uses a modern React 18 setup with TypeScript and Vite for fast development and building. The architecture follows a component-based design with:

- **Routing**: Wouter for lightweight client-side routing with lazy-loaded pages for performance optimization
- **Styling**: Tailwind CSS with shadcn/ui component system using Radix primitives for accessibility
- **State Management**: TanStack Query for server state management and caching
- **Animation**: Framer Motion for smooth, accessible micro-interactions with reduced-motion support
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Component Structure
The frontend is organized into distinct layers:
- Layout components (Header, Footer)
- Page components for different routes
- Section components for reusable content blocks
- UI components from shadcn/ui for consistent design

### Backend Architecture
The server uses Express.js with TypeScript, providing:

- **API Layer**: RESTful endpoints for data operations and business logic
- **Database Layer**: Drizzle ORM with PostgreSQL via Neon serverless for type-safe database operations
- **File Structure**: Modular organization with separate routing, storage, and database configuration

### Data Storage Solutions
The application uses PostgreSQL as the primary database with the following key entities:
- Users (admin/staff management)
- Services and specialties (business offerings)
- Jobs and job applications
- Client testimonials and case studies
- Career advisory purchases and tracking
- Company logos and candidate stories

The database schema is defined using Drizzle ORM with proper relationships and constraints.

### Authentication and Authorization
The system implements session-based authentication for administrative users, with role-based access control differentiating between admin and staff permissions.

### Performance and SEO Optimizations
- Code splitting with lazy-loaded routes
- Optimized asset loading and caching strategies
- Comprehensive SEO setup including meta tags, Open Graph, and JSON-LD schema
- Responsive design optimized for all device sizes

## External Dependencies

### Payment Processing
- **Stripe**: Integrated for Career Advisory program payments and success fee collection
- **React Stripe.js**: Frontend Stripe integration for secure payment processing

### Database and Hosting
- **Neon Database**: Serverless PostgreSQL hosting with WebSocket support
- **Drizzle ORM**: Type-safe database operations and migrations

### UI and Design System
- **Radix UI**: Headless component primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Typography using Sora for headings and Inter for body text

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast bundling for production builds

### Third-Party Services (Placeholder Integration)
- **Google Tag Manager**: Analytics and tracking setup
- **LinkedIn Insight**: Professional network tracking
- **HubSpot**: CRM and marketing automation preparation

The architecture emphasizes type safety, performance, and maintainability while providing a solid foundation for scaling the business operations.