Real-Time Recipe Dashboard

A full-stack Recipe Dashboard application built using React (Next.js), Node.js, Express, and MongoDB.
It allows users to view recipes, toggle their publish status, and view real-time updates whenever data changes in the backend or database.

✨ Features:

Database integration using MongoDB
API endpoints for fetching and updating recipes
Interactive dashboard to display dishes and details
Toggle publish/unpublish status instantly
Real-time updates (optional using WebSockets / Firebase)
Responsive, clean, and modern UI
Deployable frontend (Vercel, Netlify)
Deployable backend (Render, Railway)

🛠️ Tech Stack

Frontend: React (Next.js), Tailwind CSS
Backend: Node.js, Express.js
Database: MongoDB (Mongoose)
Testing: Postman, https://hoppscotch.io/
Deployment: Vercel, Render, Railway


📂 Folder Structure

backend/
│── models/ (Database schemas)
│── routes/ (API routes)
│── controllers/ (Business logic)
│── config/ (Database connection)
│── server.js (Main server file)

frontend/
│── pages/ (Next.js pages)
│── components/ (Reusable UI components)
│── utils/api.js (Axios API setup)
│── styles/ (UI styles)

README.md

📜 Database Schema (Mongoose)
{
  dishId: String,
  dishName: String,
  imageUrl: String,
  isPublished: Boolean
}

🚀 Getting Started

1️⃣ Clone the repository

git clone https://github.com/Prithviraj162003/Food-recipe-website.git
cd recipe-dashboard


2️⃣ Backend Setup

cd backend
npm install


Create .env file:

MONGO_URI=your_mongodb_connection_string
PORT=5000


Start backend:

npm start


3️⃣ Frontend Setup

cd frontend
npm install
npm run dev

📡 API Documentation

GET /recipes 👉 Fetch all recipes
PUT /recipes/:dishId/toggle 👉 Toggle publish status
POST /recipes 👉 Add new recipe

🔍 Sample Response
[
  {
    "dishId": "1",
    "dishName": "Paneer Butter Masala",
    "imageUrl": "https://example.com/paneer.jpg",
    "isPublished": true
  }
]

🧪 API Testing Tools

Postman
https://hoppscotch.io/

Example tests:
GET http://localhost:5000/recipes
PUT http://localhost:5000/recipes/1/toggle

🌐 Deployment Options

Frontend: Vercel, Netlify
Backend: Render, Railway
Database: MongoDB Atlas
Static Hosting: GitHub Pages

📸 Screenshots (Add images here manually)

Dashboard UI

Publish/Toggle View

🤝 Contributing

Pull requests welcome.
Feel free to fork this repo, make improvements, and submit a PR.

📧 Contact

Prithvi Raj E M
Email: prithvi162003@gmail.com

GitHub: 
https://github.com/Prithviraj162003/
