# Overview

TravelTracker is a full-stack web application for managing personal travel experiences. Users can track past trips, plan upcoming adventures, and organize future travel ideas. The application provides a clean interface for creating, viewing, and managing travel destinations with status categorization (Past, Upcoming, Planned).

## Recent Changes (August 17, 2025)
- Added comprehensive Notes field to trip entries for freeform text storage
- Implemented full itinerary management system with multiple items per trip
- Each itinerary item includes: Title, Address, City, State/Country, flexible dates with precision, and notes
- Enhanced TripModal with optimized field arrangement:
  1. Trip Title → 2. Start/End Dates → 3. Address → 4. City → 5. State (if US) → 6. Country/Status (side-by-side) → 7. Itinerary → 8. Notes
- Set United States as default country selection for improved user experience
- Updated TripCard to display notes preview and itinerary item count
- Fixed accessibility warnings by adding proper dialog descriptions
- All itinerary data stored as JSON array within trip entries for efficient data management

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: TanStack React Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation
- **Authentication Flow**: Protected routes with automatic redirects based on authentication state

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON responses
- **Middleware**: Custom logging, JSON parsing, and error handling
- **Development**: Hot reloading with Vite integration in development mode
- **Build**: esbuild for production bundling

## Data Layer
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Connection**: Connection pooling with @neondatabase/serverless
- **Schema Design**: Normalized tables for users, trips, and sessions with proper foreign key relationships

## Authentication System
- **Provider**: Replit Auth with OpenID Connect
- **Session Management**: Express sessions with PostgreSQL session store
- **Security**: HTTP-only cookies, CSRF protection, and secure session configuration
- **User Management**: Automatic user creation/updates on authentication

## Key Design Patterns
- **Shared Types**: Common schema definitions in `/shared` directory used by both client and server
- **Type Safety**: End-to-end TypeScript with Zod schema validation
- **Error Handling**: Centralized error handling with proper HTTP status codes
- **API Structure**: Consistent REST endpoints with proper HTTP verbs and status codes
- **Component Architecture**: Reusable UI components with proper separation of concerns

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect
- **Connection Pooling**: @neondatabase/serverless for optimized database connections

## Authentication Services
- **Replit Auth**: OpenID Connect authentication provider
- **Session Storage**: PostgreSQL-backed session management with connect-pg-simple

## UI Libraries
- **Shadcn/ui**: Complete component library built on Radix UI primitives
- **Radix UI**: Headless UI components for accessibility and behavior
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **Vite**: Build tool and development server with HMR
- **esbuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Static typing with strict configuration
- **Replit Integration**: Development environment integration with runtime error overlays

## Client-Side Libraries
- **TanStack React Query**: Server state management with caching and background updates
- **React Hook Form**: Form handling with validation integration
- **Zod**: Runtime type validation for forms and API responses
- **Wouter**: Lightweight routing solution for React
- **date-fns**: Date manipulation and formatting utilities