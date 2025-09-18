# Simple E-commerce Product Catalog (MERN)

## Project Overview
This is a simple MERN stack e-commerce project for listing products, viewing details, and managing a shopping cart.

### Features
- Product list page
- Product detail page
- Add to cart
- Cart page with quantity update and total price

### Tech Stack
- MongoDB, Express.js, React.js, Node.js
- React Hooks (useState, useEffect, useContext, useReducer)

### How to Run
1. Clone the repo.
2. Backend: `cd backend && npm install && npm run dev`
3. Frontend: `cd frontend && npm install && npm start`
4. Ensure MongoDB URI is set in `.env` inside `backend/`

### Seeder
Run `node seed.js` inside `backend/` to insert sample products.

### Interview Questions Covered
See code and comments for answers to:
1. React Hooks
2. useState, useEffect
3. Props vs State
4. Passing data between components
5. Cart state management
6. React Router
7. Filtering products by category
8. Connecting React to backend API
9. Reusable components
10. Calculating total price in cart
