# Vijaya Diary - Milk & Dairy Products Delivery App

<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview

This is a comprehensive milk and dairy products delivery application with both web and mobile components:

### Web Application (Next.js)
- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Features**: Product catalog, cart management, user authentication, admin dashboard
- **Architecture**: App Router with server components where applicable

### Mobile Application (React Native)
- **Framework**: React Native with TypeScript
- **Navigation**: React Navigation v6 (Bottom Tabs + Stack)
- **Features**: Cross-platform mobile app for iOS and Android
- **Architecture**: Context-based state management

## Key Features to Implement

1. **User Authentication**
   - Login/Register functionality
   - User profile management
   - Address management

2. **Product Management**
   - Product catalog with categories (Milk, Cheese, Yogurt, Butter, Cream)
   - Product search and filtering
   - Detailed product pages

3. **Shopping Cart & Orders**
   - Add/remove items from cart
   - Quantity management
   - Order placement and tracking
   - Order history

4. **Delivery & Subscription**
   - Delivery time slot selection
   - Recurring delivery subscriptions
   - Real-time order tracking

5. **Payment Integration**
   - Stripe payment processing
   - Multiple payment methods
   - Order confirmation and receipts

6. **Admin Dashboard**
   - Product management
   - Order management
   - Customer management
   - Analytics and reporting

## Coding Guidelines

### General
- Use TypeScript for type safety
- Follow functional programming principles
- Implement proper error handling
- Use meaningful component and variable names

### Web (Next.js)
- Use App Router for routing
- Implement server components where possible
- Use Tailwind CSS for styling
- Implement responsive design (mobile-first)
- Use Framer Motion for animations
- Follow Next.js best practices for performance

### Mobile (React Native)
- Use React Navigation for navigation
- Implement platform-specific code when needed
- Use StyleSheet for styling
- Follow React Native performance best practices
- Ensure proper handling of device permissions

### State Management
- Use React Context for global state
- Implement proper reducer patterns
- Keep state as minimal as possible
- Use local state for component-specific data

### API Integration
- Create a consistent API layer
- Implement proper error handling
- Use proper HTTP status codes
- Implement caching strategies

## File Structure Conventions

```
src/
├── app/                 # Next.js app router pages
├── components/          # Reusable UI components
├── lib/                # Utility functions and providers
├── types/              # TypeScript type definitions
└── styles/             # Global styles

mobile/
├── src/
│   ├── screens/        # Mobile screens
│   ├── components/     # Mobile components
│   ├── contexts/       # React contexts
│   ├── services/       # API services
│   └── utils/          # Utility functions
```

## Design System

### Colors
- Primary: Blue (#2563eb)
- Secondary: Gray shades
- Success: Green (#10b981)
- Error: Red (#ef4444)
- Warning: Yellow (#f59e0b)

### Typography
- Font Family: Inter
- Responsive font sizes
- Consistent font weights

### Components
- Use consistent spacing (4px, 8px, 12px, 16px, 20px, 24px)
- Consistent border radius (4px, 8px, 12px, 16px)
- Consistent shadows and elevation

## Testing
- Write unit tests for utility functions
- Implement integration tests for key user flows
- Test mobile app on both iOS and Android
- Test responsive design on various screen sizes

## Performance
- Optimize images and assets
- Implement lazy loading
- Use proper caching strategies
- Monitor bundle size
- Optimize for mobile performance
