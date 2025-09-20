# 🎬 YouTube Clone (MERN Stack)

A full-stack YouTube Clone built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js).  
The project implements video uploading, playback, likes/dislikes, comments, channels, authentication, search, filters, and responsive design.

---

## 🚀 Features

### 🔹 Frontend (React + Tailwind CSS)
- Responsive **Home Page** with sidebar, filters, and video grid
- **Video Player Page** with:
  - Video playback
  - Likes 👍 / Dislikes 👎
  - Comments section
  - Channel info
  - Recommended videos sidebar
- **Channel Page** where users can view channel details and videos
- **Authentication**
  - Register new users
  - Login with JWT-based authentication
  - Logout support
- **Search & Filter**
  - Search videos by title
  - Filter videos by category
- **Responsive design** across desktop, tablet, and mobile

### 🔹 Backend (Node.js + Express.js + MongoDB)
- REST API with proper route structure for:
  - Users & Authentication
  - Videos
  - Channels
  - Comments
- **JWT-based authentication middleware** for protected routes
- **MongoDB data handling** with Mongoose models
- Seeder script for initial videos, channels, and users

---

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, React Router DOM, Tailwind CSS, Axios
- **Backend:** Node.js, Express.js, Mongoose, JWT, Bcrypt
- **Database:** MongoDB (Atlas or local)
- **Tools:** GitHub, Postman, VS Code

---

## 📂 Project Structure

YT-Clone-Mern/
│── client/ # Frontend (React + Vite + Tailwind)
│ ├── src/
│ │ ├── components/ # Reusable UI components
│ │ ├── pages/ # Pages (Home, VideoPlayer, Channel, Auth)
│ │ ├── api/ # Axios setup
│ │ ├── App.jsx # Router setup
│ │ └── main.jsx # React entry point
│ ├── index.html
│ └── package.json
│
│── server/ # Backend (Node + Express)
│ ├── src/
│ │ ├── models/ # Mongoose models
│ │ ├── routes/ # API routes
│ │ ├── middleware/ # Auth middleware
│ │ ├── lib/ # DB connection
│ │ └── index.js # Server entry point
│ └── package.json
│
│── README.md

## 👨‍💻 Author
Developed as a **capstone MERN project** for Internshala training.  
## GitHub Repository
You can view the full source code here:  
👉 [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME](https://github.com/Eshopmk/YT-Clone-Mern)

## Important Note
The `node_modules` folders have been deleted before submission to reduce file size, as per standard practice.  
To run the project locally, please install the dependencies using:

### For server:
```bash
cd server
npm install

For client:
cd client
npm install
