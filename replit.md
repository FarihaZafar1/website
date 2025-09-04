# Overview

This is a full-stack web application for The Nova Clinic, a medical aesthetics clinic specializing in treatment packages and combinations. The application allows customers to browse and select various aesthetic and wellness treatment packages with discounted pricing tiers. It features a modern React frontend with a comprehensive UI component library, Express.js backend with database integration, and is designed for easy deployment and scalability.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React 18** with TypeScript for type safety and modern development practices
- **Vite** as the build tool and development server for fast hot module replacement
- **Wouter** for lightweight client-side routing instead of React Router
- **TanStack Query (React Query)** for server state management and API caching
- **Tailwind CSS** for utility-first styling with custom CSS variables for theming
- **Shadcn/ui component library** built on Radix UI primitives for accessible, customizable components
- Component structure follows feature-based organization with reusable UI components

## Backend Architecture  
- **Express.js** server with TypeScript for type-safe API development
- **RESTful API design** with `/api` prefix for all backend routes
- **Modular route registration** system for scalable endpoint management
- **Storage abstraction layer** with interface-based design allowing for different storage implementations
- **Memory storage implementation** for development with easy migration path to database storage
- **Request/response logging middleware** for debugging and monitoring

## Data Layer
- **Drizzle ORM** with PostgreSQL dialect for type-safe database operations
- **Neon Database** serverless PostgreSQL for cloud-native data persistence
- **Database migrations** managed through Drizzle Kit for version control
- **Zod schema validation** integrated with Drizzle for runtime type checking
- **Shared schema definitions** between frontend and backend for consistency

## UI/UX Design System
- **Design tokens** implemented via CSS custom properties for consistent theming
- **Responsive design** with mobile-first approach using Tailwind breakpoints
- **Accessibility-first** components built on Radix UI primitives
- **Component variants** using class-variance-authority for systematic styling
- **Font integration** with Google Fonts (Inter, Font Awesome icons)

## Development Workflow
- **TypeScript configuration** with path mapping for clean imports
- **ESM modules** throughout the stack for modern JavaScript practices  
- **Development/production** build processes with different optimizations
- **Hot module replacement** in development for fast iteration cycles

# External Dependencies

## Database & Infrastructure
- **Neon Database** - Serverless PostgreSQL database service
- **Drizzle ORM** - Type-safe database toolkit and query builder
- **Drizzle Kit** - Database migration and introspection tools

## Frontend Libraries
- **React & ReactDOM** - Core UI library and rendering
- **Vite** - Build tool and development server
- **TanStack React Query** - Server state management and caching
- **Wouter** - Lightweight client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives (20+ components)
- **Lucide React** - Modern icon library
- **React Hook Form** - Form state management with validation
- **Zod** - Runtime type validation and schema definition

## Backend Dependencies
- **Express.js** - Web application framework
- **tsx** - TypeScript execution environment for development
- **esbuild** - Fast bundler for production builds

## Development Tools
- **TypeScript** - Static type checking and enhanced developer experience
- **PostCSS & Autoprefixer** - CSS processing and browser compatibility
- **Replit-specific plugins** - Development environment integration and error handling