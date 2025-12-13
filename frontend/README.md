# Food Delivery Frontend

Modern React frontend for the Food Delivery System microservices architecture.

## Features

- 🍔 Restaurant browsing with search functionality
- 📋 Menu viewing and item selection
- 🛒 Shopping cart with persistent storage
- 📦 Order creation and tracking
- 🚚 Real-time delivery status updates
- ⭐ Rating and review system
- 📱 Fully responsive design
- 🎨 Modern UI with Tailwind CSS

## Tech Stack

- **React 18** - UI library
- **React Router** - Navigation
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icons

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (optional, defaults to http://localhost:8080/api):
```
VITE_API_BASE_URL=http://localhost:8080/api
```

3. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## API Integration

The frontend connects to the Spring Cloud Gateway at `http://localhost:8080/api` which routes to:
- `/api/restaurants` - Restaurant service
- `/api/orders` - Order service
- `/api/deliveries` - Delivery service
- `/api/ratings` - Rating service

Make sure all microservices are running before using the frontend.

