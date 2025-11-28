# ShopiNow - E-Commerce Platform

A modern e-commerce platform built with Angular, featuring a clean UI/UX, comprehensive product browsing, search functionality, shopping cart, and checkout process.

## 🚀 Features

### Core Functionality
- **Product Browsing**: Browse featured products with filtering and sorting
- **Advanced Search**: Search products by name, description, category, and tags
- **Category Navigation**: Browse products by category (Electronics, Fashion, Home, Beauty, Sports)
- **Shopping Cart**: Add products to cart with quantity management
- **Checkout Process**: Complete checkout with shipping address and payment details
- **User Authentication**: Login and registration pages
- **Product Details**: Detailed product pages with related products
- **Amazon-Style Design**: Clean, professional interface inspired by Amazon
- **Responsive Design**: Fully responsive layout for desktop, tablet, and mobile devices
- **Filtering & Sorting**: Filter by category, price range, and rating. Sort by relevance, price, rating, and newest
- **Sticky Navigation**: Fixed header with search and category navigation
- **Search Suggestions**: Autocomplete suggestions while typing
- **Cart Persistence**: Shopping cart saved to localStorage

## 🛠️ Tech Stack

- **Framework**: Angular 21.0.0
- **Language**: TypeScript 5.9.2
- **Styling**: SCSS
- **UI Framework**: Bootstrap 5.3.8
- **State Management**: RxJS 7.8.0 (BehaviorSubject, Observables)
- **Routing**: Angular Router
- **Forms**: Angular Forms (Template-driven)
- **Testing**: Vitest 4.0.8
- **Package Manager**: npm 10.9.3

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup Steps

1. **Clone the repository** (if applicable) or navigate to the project directory

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:4200
   ```

## 🏗️ Project Structure

```
shopinow/
├── src/
│   ├── app/
│   │   ├── components/          # Reusable components
│   │   │   └── product-card.component.ts
│   │   ├── data/                # Mock data
│   │   │   └── product-data.ts
│   │   ├── layout/             # Layout components
│   │   │   ├── app-shell.component.ts    # Main layout with navbar
│   │   │   └── app-footer.component.ts   # Footer component
│   │   ├── pages/              # Page components
│   │   │   ├── home-page.component.ts
│   │   │   ├── search-results-page.component.ts
│   │   │   ├── category-page.component.ts
│   │   │   ├── product-detail-page.component.ts
│   │   │   ├── cart-page.component.ts
│   │   │   ├── checkout-page.component.ts
│   │   │   └── auth-page.component.ts
│   │   ├── services/           # Services
│   │   │   ├── cart.service.ts
│   │   │   └── search.service.ts
│   │   ├── pipes/             # Custom pipes
│   │   │   └── floor.pipe.ts
│   │   ├── app.routes.ts      # Route configuration
│   │   └── app.ts             # Root component
│   └── styles.scss            # Global styles
├── package.json
└── README.md
```

## 📄 Available Routes

- `/` - Homepage with featured products and filters
- `/search?q=query&category=category` - Search results page
- `/category/:category` - Category page (electronics, fashion, home, beauty, sports)
- `/product/:id` - Product detail page
- `/cart` - Shopping cart page
- `/checkout` - Checkout page
- `/auth/login` - Login page
- `/auth/register` - Registration page
- `/account` - Account page (placeholder)

## 🎨 Key Features Explained

### Search Functionality
- **Smart Search**: Prioritizes product name matches
- **Short Query Handling**: For 1-2 character queries, only searches product names
- **Category Filtering**: Filter search results by category
- **Advanced Filters**: Price range and rating filters
- **Autocomplete**: Real-time search suggestions

### Shopping Cart
- **Persistent Cart**: Cart items saved to localStorage
- **Quantity Management**: Update quantities directly in cart
- **Real-time Updates**: Cart badge updates automatically
- **Price Calculation**: Automatic subtotal, tax, and total calculation

### Product Filtering
- **Category Filter**: Filter by product category
- **Price Range**: Set minimum and maximum price
- **Rating Filter**: Filter by minimum rating (4+, 4.5+)
- **Sorting Options**: 
  - Relevance
  - Price: Low to High
  - Price: High to Low
  - Customer Rating
  - Newest Arrivals

## 🎯 Usage Examples

### Searching for Products
1. Type in the search bar (e.g., "phone")
2. Select a category from the dropdown (optional)
3. Press Enter or click the search button
4. View filtered results with advanced filters

### Adding to Cart
1. Browse products on homepage or category pages
2. Click "Add to Cart" on any product card
3. View cart by clicking the cart icon in the navbar
4. Adjust quantities or remove items

### Filtering Products
1. On homepage or search results, use the sidebar filters
2. Select category, set price range, or choose minimum rating
3. Results update automatically
4. Use "Clear all" to reset filters

## 🔧 Development

### Available npm Scripts

- `npm start` - Start the development server (runs on http://localhost:4200)
- `npm run build` - Build the application for production
- `npm run watch` - Build and watch for changes in development mode
- `npm test` - Run unit tests using Vitest
- `npm run ng` - Access Angular CLI directly

### Build for Production
```bash
npm run build
```

The build artifacts will be stored in the `dist/shopinow/` directory.

### Run Tests
```bash
npm test
```

Tests are configured using Vitest. The test suite includes component tests and service tests.

### Development Server
```bash
npm start
```

The development server will automatically reload when you make changes to the source files.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The production build will be in `dist/shopinow/browser/`. You can deploy this folder to any static hosting service:

- **Netlify**: Drag and drop the `browser` folder
- **Vercel**: Connect your repository or deploy the `browser` folder
- **GitHub Pages**: Copy contents of `browser` folder to your gh-pages branch
- **AWS S3**: Upload the `browser` folder contents to an S3 bucket
- **Firebase Hosting**: Use `firebase deploy` after configuring Firebase

### Environment Variables
No environment variables are required for this application. All data is static and stored in the codebase.

## 📝 Notes

- This is a frontend-only application with mock data
- Cart data is persisted in localStorage (key: `shopinow_cart`)
- Product images are loaded from Unsplash
- All product data is static (no database)
- No backend API required - all functionality is client-side

## 📊 Project Status

- ✅ Core features implemented
- ✅ Responsive design complete
- ✅ Search and filtering working
- ✅ Cart functionality operational
- ⚠️ Backend integration pending
- ⚠️ Authentication is UI-only

## 🤝 Contributing

This is a personal project, but suggestions and improvements are welcome!

If you'd like to contribute:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues, questions, or suggestions, please open an issue on the repository.

## 📄 License

This project is for educational purposes.

---

**Built with ❤️ using Angular**
