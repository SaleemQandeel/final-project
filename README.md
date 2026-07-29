# Gaza Aid News API

## 📌 Overview

Gaza Aid News API is a backend application built with Node.js and Express.js.

The main purpose of this project is to collect, process, and provide news related to humanitarian aid in Gaza through a RESTful API.

The system uses web scraping techniques to gather news data from external sources and provides structured API endpoints for accessing the information.

---

## 🚀 Features

* 📰 Scrape aid-related news from external websites
* 🔄 Fetch and process external data automatically
* 🔐 User authentication using JWT
* 🔒 Password encryption using bcrypt
* ✅ Request validation using Joi
* 🗄️ MongoDB database integration
* 🛡️ Security protection using Helmet
* 🚦 API rate limiting
* 🌐 RESTful API architecture

---

## 🛠️ Technologies Used

* Node.js
* Express.js
* MongoDB
* Axios
* Cheerio (Web Scraping)
* JSON Web Token (JWT)
* bcryptjs
* Joi Validation
* Helmet
* Express Rate Limit
* dotenv

---

## 📂 Project Structure

```
gaza-aid-news-api
│
├── configurations     # Application and database configuration
├── controllers        # Handle API requests
├── models             # Database models
├── routes             # API routes
├── services           # Business logic and scraping services
├── validators         # Request validation schemas
│
├── app.js             # Express application setup
├── index.js           # Server entry point
├── package.json       # Dependencies and scripts
└── .env               # Environment variables
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/SaleemQandeel/final-project.git
```

Navigate to the project directory:

```bash
cd final-project
```

Install dependencies:

```bash
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

## ▶️ Running the Application

Start the server:

```bash
npm start
```

The API will run on:

```
http://localhost:5000
```

---

## 📡 API Description

The API provides endpoints for:

* Authentication
* News management
* Scraping news sources
* Retrieving Gaza aid news data

(Add your actual routes here)

---

## 🔐 Security

The project implements:

* JWT-based authentication
* Password hashing
* HTTP security headers
* Rate limiting to prevent abuse
* Input validation

---

## 👨‍💻 Author

**Saleem Wael Qandeel**

GitHub:
https://github.com/SaleemQandeel

