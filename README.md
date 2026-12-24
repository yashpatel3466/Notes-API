
# Notes API

A RESTful Notes API built using Node.js, Express.js, MongoDB and Mongoose.

## Features

- Create a new note
- Get all notes
- Get a single note
- Update an existing note
- Delete a note
- Mongoose schema validation
- Compound indexing
- Population using User references
- Category filtering
- API testing using Postman

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman
- Git & GitHub

## Project Structure

```text
Notes-API/
├── config/
│   └── db.js
├── models/
│   ├── Note.js
│   └── User.js
├── controllers/
│   └── noteController.js
├── routes/
│   ├── noteRoutes.js
│   └── userRoutes.js
├── screenshots/
├── .env
├── .gitignore
├── server.js
├── package.json
└── README.md
```

## Installation

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd Notes-API
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/notesDB
```

For MongoDB Atlas, use your own connection string.

### 4. Start the server

```bash
npm run dev
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/users | Create user |
| POST | /api/notes | Create note |
| GET | /api/notes | Get all notes |
| GET | /api/notes/:id | Get single note |
| PATCH | /api/notes/:id | Update note |
| DELETE | /api/notes/:id | Delete note |

## Example Request

### Create a User

**POST** `/api/users`

```json
{
  "name": "Yash",
  "email": "yash@example.com"
}
```

### Create a Note

**POST** `/api/notes`

```json
{
  "title": "MongoDB Notes",
  "content": "Learning MongoDB and Mongoose",
  "category": "Study",
  "isPinned": true,
  "user": "USER_ID"
}
```

Replace USER_ID with the actual user ID.

## Mongoose Validation

- Title is required.
- Title must contain 3 to 100 characters.
- Content is required.
- Category must be Study, Personal, Work or Other.
- User reference is required.
- isPinned defaults to false.

## Indexing

A compound index is created on the user and category fields.

```javascript
noteSchema.index({ user: 1, category: 1 });
```

## Population

Mongoose populate() retrieves the associated user information.

```javascript
Note.find().populate("user", "name email");
```

## API Testing

All CRUD endpoints can be tested using Postman.

## Screenshots

Postman API testing screenshots are available in the screenshots folder.

## HTTP Status Codes

| Status Code | Meaning |
|-------------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request |
| 404 | Not Found |
| 500 | Internal Server Error |

## Author

Yash Patel
