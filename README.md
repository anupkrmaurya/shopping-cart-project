Shopping Cart Application
A full-stack shopping cart web application with:

Backend: Go language using Gin framework, GORM ORM, SQLite database, JWT authentication, and CORS support.

Frontend: React.js, Axios for API calls, simple UI for user signup/login, item browsing, cart management, and orders.

Features
User signup and login with JWT-based authentication.

List, add, and view items.

Add items to a cart.

View cart contents.

Checkout orders.

View order history.

Technology Stack
Backend: Go, Gin, GORM, SQLite, JWT, bcrypt, Gin CORS middleware

Frontend: React, Axios, Create React App

Getting Started
Prerequisites
Go installed (version 1.18+ recommended)
Download Go

Node.js and npm installed
Download Node.js

Backend Setup
Open a terminal and navigate to the backend directory:

bash
cd shopping-cart-backend
Initialize Go modules and install dependencies (if not done yet):

bash
go mod tidy
Run the backend server:

bash
go run main.go
The backend server will start at http://localhost:8080.

Frontend Setup
Open a new terminal and navigate to the frontend directory:

bash
cd shopping-cart-frontend
Install frontend dependencies:

bash
npm install
Start the React development server:

bash
npm start
The frontend will be available at http://localhost:3000.

Usage
Sign up for a new account or log in with existing credentials.

Browse items on the main page.

Click on any item to add it to your cart.

Use toolbar buttons to view your cart, order history, or checkout.

Logout to end your session.

API Endpoints
Method	Endpoint	Description	Auth Required
POST	/users	User signup	No
POST	/users/login	User login (returns JWT token)	No
GET	/users	List all users	No
POST	/items	Add new item	No
GET	/items	List all items	No
POST	/carts	Add item to user's cart	Yes
GET	/carts	Get user's cart contents	Yes
POST	/orders	Place an order (checkout)	Yes
GET	/orders	Get user's order history	Yes
Project Structure
text
shopping-cart-project/
├── shopping-cart-backend/
│   ├── main.go
│   ├── handlers/
│   ├── middleware/
│   ├── models/
│   ├── utils/
│   └── go.mod
└── shopping-cart-frontend/
    ├── public/
    ├── src/
    ├── package.json
    └── package-lock.json
Important Notes
The backend uses SQLite (test.db) for simplicity.

Authentication is JWT based — after login you receive a token sent in Authorization header as Bearer <token>.

CORS is enabled in backend to allow calls from frontend localhost:3000.

The backend seeds some sample items (iPhone 13, Samsung Galaxy S22, Google Pixel 6) on startup.

The frontend UI shows simple alerts for feedback (e.g., on cart add, checkout success).

Troubleshooting
CORS errors?
Ensure backend has CORS middleware enabled (r.Use(cors.Default())) and backend restarted.

404 or unauthorized errors?
Verify the frontend sends the JWT token in the Authorization header for protected requests.

Go tool not recognized?
Make sure Go is installed and added to your environment PATH.

Node.js/npm errors?
Ensure Node.js is installed, run npm install in frontend folder before starting.