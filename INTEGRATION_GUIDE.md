# Frontend-Backend Integration Guide

## Overview
The Angular frontend has been fully integrated with the Spring Boot backend. All product data, cart operations, authentication, and search functionality now communicate with the backend API.

## What Was Integrated

### 1. **API Service** (`api.service.ts`)
- Centralized HTTP client for all backend API calls
- Handles products, categories, cart, authentication, and orders
- Automatically includes JWT tokens in authenticated requests

### 2. **Authentication Service** (`auth.service.ts`)
- Manages user login and registration
- Stores JWT tokens in localStorage
- Provides authentication state management

### 3. **Product Service** (`product.service.ts`)
- Fetches products from backend API
- Converts backend DTOs to frontend Product interface
- Caches products for performance

### 4. **Cart Service** (Updated)
- Uses backend API for authenticated users
- Falls back to localStorage for non-authenticated users
- Handles cart operations (add, update, remove, clear)

### 5. **Search Service** (Updated)
- Uses backend search API
- Provides search suggestions from backend data

### 6. **HTTP Interceptor** (`auth.interceptor.ts`)
- Automatically adds JWT tokens to authenticated requests
- Configured in `app.config.ts`

## Updated Components

All components have been updated to use the new services:
- **Home Page**: Fetches featured products from backend
- **Search Results**: Uses backend search API
- **Category Page**: Loads products by category from backend
- **Product Detail**: Fetches product details from backend
- **Cart Page**: Uses backend cart API (with localStorage fallback)
- **Auth Page**: Integrated with backend authentication
- **App Shell**: Updated to use Observable-based services

## API Endpoints Used

### Products
- `GET /api/products` - Get all products
- `GET /api/products/featured` - Get featured products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{category}` - Get products by category
- `GET /api/products/search?q={query}` - Search products
- `GET /api/products/filter` - Filter products

### Categories
- `GET /api/categories` - Get all categories

### Cart (Requires Authentication)
- `GET /api/cart` - Get cart items
- `POST /api/cart/items?productId={id}&quantity={qty}` - Add to cart
- `PUT /api/cart/items/{id}?quantity={qty}` - Update quantity
- `DELETE /api/cart/items/{id}` - Remove from cart
- `DELETE /api/cart` - Clear cart

### Authentication
- `POST /api/auth/login` - Login
- `POST /api/auth/register` - Register

## Configuration

### Environment
The API URL is configured in `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

### HTTP Client
HttpClient is configured in `app.config.ts` with the auth interceptor.

## How It Works

### Product Loading
1. Components request products from `ProductService`
2. `ProductService` calls `ApiService` to fetch from backend
3. Backend DTOs are converted to frontend `Product` interface
4. Products are cached and returned to components

### Cart Operations
1. **Authenticated Users**: All cart operations go through backend API
2. **Non-authenticated Users**: Cart operations use localStorage as fallback
3. Cart items are synced when user logs in

### Authentication Flow
1. User submits login/register form
2. `AuthService` calls backend API
3. JWT token is stored in localStorage
4. Token is automatically included in subsequent requests via interceptor

## Testing the Integration

### 1. Start Backend
```bash
cd backend
mvn spring-boot:run
```
Backend should run on `http://localhost:8080`

### 2. Start Frontend
```bash
cd ShopiNow
npm start
```
Frontend should run on `http://localhost:4200`

### 3. Test Scenarios

#### Test Product Loading
- Navigate to homepage - should see featured products from database
- Search for products - should return results from backend
- Browse categories - should show products from database

#### Test Cart (Without Auth)
- Add products to cart - should work with localStorage
- Update quantities - should work
- Remove items - should work

#### Test Authentication
- Register a new user
- Login with credentials
- Cart should sync with backend after login

#### Test Cart (With Auth)
- After login, add products to cart
- Cart items should persist in database
- Refresh page - cart should reload from backend

## Troubleshooting

### Products Not Loading
- Check if backend is running on port 8080
- Check browser console for CORS errors
- Verify database has products (check Swagger UI)

### Cart Not Working
- Check if user is authenticated
- Check browser console for API errors
- Verify JWT token is stored in localStorage

### CORS Errors
- Backend CORS is configured to allow `http://localhost:4200`
- If using different port, update `CorsConfig.java`

### Authentication Issues
- Check backend logs for authentication errors
- Verify JWT secret is configured in `application.properties`
- Check token expiration settings

## Next Steps

1. **User Registration**: Users can now register and login
2. **Persistent Cart**: Cart is saved to database for authenticated users
3. **Order Management**: Ready to implement order creation
4. **Product Management**: Backend can be extended for admin features

## Notes

- Product IDs: Frontend uses string IDs (e.g., "smartwatch-neo"), backend uses numeric IDs. The service handles conversion automatically.
- Cart Fallback: Non-authenticated users can still use the cart via localStorage.
- Error Handling: All services include error handling with fallbacks where appropriate.

