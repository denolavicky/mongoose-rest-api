# REST API with Node.js, Express & Mongoose

A simple REST API built with Node.js, Express, and Mongoose that performs full CRUD operations on a MongoDB database.

---

## Project Structure
mongoose-rest-api/
├── config/
│   └── .env
├── models/
│   └── User.js
├── node_modules/
├── .gitignore
├── package.json
├── README.md
└── server.js

---

## Technologies Used

- **Node.js** — JavaScript runtime
- **Express.js** — Web framework for building the API
- **Mongoose** — ODM library for MongoDB
- **dotenv** — Loads environment variables from `.env`
- **MongoDB Compass** — Local MongoDB database
- **Postman** — API testing

---

## Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/YOURUSERNAME/mongoose-rest-api.git
cd mongoose-rest-api
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `config/.env` file and add:
```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/mongoose-rest-api
```

### 4. Start the server
```bash
node server.js
```

---

## API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/users` | Get all users |
| POST | `/users` | Create a new user |
| PUT | `/users/:id` | Update a user by ID |
| DELETE | `/users/:id` | Delete a user by ID |

---

## Request & Response Examples

### POST /users — Create a user
**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25
}
```
**Response:**
```json
{
  "_id": "6a27d082cf087bcd2a4069f7",
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25,
  "createdAt": "2026-06-09T08:36:18.715Z",
  "updatedAt": "2026-06-09T08:36:18.715Z",
  "__v": 0
}
```

### GET /users — Get all users
**Response:**
```json
[
  {
    "_id": "6a27d082cf087bcd2a4069f7",
    "name": "John Doe",
    "email": "john@example.com",
    "age": 25,
    "createdAt": "2026-06-09T08:36:18.715Z",
    "updatedAt": "2026-06-09T08:36:18.715Z",
    "__v": 0
  }
]
```

### PUT /users/:id — Update a user
**Request Body:**
```json
{
  "name": "Jane Doe",
  "age": 30
}
```
**Response:**
```json
{
  "_id": "6a27d082cf087bcd2a4069f7",
  "name": "Jane Doe",
  "email": "john@example.com",
  "age": 30,
  "createdAt": "2026-06-09T08:36:18.715Z",
  "updatedAt": "2026-06-09T08:38:10.649Z",
  "__v": 0
}
```

### DELETE /users/:id — Delete a user
**Response:**
```json
{
  "message": "User deleted successfully"
}
```

---

## Testing
All routes were tested using **Postman**.

---

## Author
Victoria Adenola