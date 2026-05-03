# BlogSpace - MERN Stack Blog Application

A full-stack blog application built with MongoDB, Express.js, React.js, and Node.js. Users can create, read, update, and delete blog posts, and add comments to each post.

## Features

- Create, Read, Update, Delete (CRUD) blog posts
- Add and delete comments on posts
- Search posts by title, author, or category
- Categorize posts (Technology, Travel, Food, etc.)
- Responsive design with Bootstrap 5

## Tech Stack

- **Frontend**: React.js, React Router, Axios, Bootstrap 5
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose

## Project Structure

```
blog-app/
├── backend/
│   ├── controllers/
│   │   ├── postController.js
│   │   └── commentController.js
│   ├── models/
│   │   ├── Post.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── postRoutes.js
│   │   └── commentRoutes.js
│   ├── .env.example
│   ├── server.js
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   ├── PostCard.js
    │   │   └── CommentSection.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── CreatePost.js
    │   │   ├── PostDetail.js
    │   │   └── EditPost.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/posts | Get all posts |
| GET | /api/posts/:id | Get single post |
| POST | /api/posts | Create new post |
| PUT | /api/posts/:id | Update post |
| DELETE | /api/posts/:id | Delete post |
| GET | /api/comments/:postId | Get comments for a post |
| POST | /api/comments/:postId | Add a comment |
| DELETE | /api/comments/:id | Delete a comment |

## Setup & Run Locally

### Prerequisites
- Node.js installed
- MongoDB installed and running locally (or use MongoDB Atlas)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI if needed
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

The app runs at `http://localhost:3000`  
The API runs at `http://localhost:5000`
