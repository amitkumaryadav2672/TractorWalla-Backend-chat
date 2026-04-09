# 🚀 Chat App – Real-Time MERN Backend

A **production-ready real-time chat backend** built using the ** (MongoDB, Express, Node.js)** and **Socket.io**.
This application supports **instant messaging, user management, and real-time communication features**.

---

## 📌 Project Overview

This project demonstrates:

* REST API development using Express.js
* Real-time communication using Socket.io
* MongoDB data storage using Mongoose
* Scalable chat architecture

It fulfills the requirement:

> Build a Chat Backend with REST + Socket.io and real-time messaging

---

## ✨ Features

### 💬 Core Features

* Create users
* Send messages between users
* Fetch chat history between two users
* Store messages in MongoDB

### ⚡ Real-Time Features (Socket.io)

* Instant message delivery
* Private room-based communication
* Online users tracking
* Typing indicators

### 🔥 Advanced Features

* Smart username → ObjectId resolution
* Swagger API documentation
* Automatic timestamps (`createdAt`, `updatedAt`)
* Data validation (User existence & ObjectId check)

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose
* **Real-Time:** Socket.io
* **API Docs:** Swagger 

---

## 📁 Project Structure

```
chat-app/
│
├── config/          # DB configuration
├── controllers/     # Business logic
├── models/          # Mongoose schemas
├── routes/          # API routes
├── test-client/     # Frontend test UI
├── server.js        # Main server file
├── seed.js          # Dummy data (optional)
├── .env             # Environment variables
└── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

```
git clone https://github.com/amitkumaryadav2672/Chat-App.git
cd Chat-App
```

### 2️⃣ Install Dependencies

```
npm install
```

### 3️⃣ Create .env File

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 4️⃣ Run Server

```
npm run dev
```

---

## 📖 API Documentation

Once the server is running, open:

👉 **Swagger UI (API Docs):**
http://localhost:5000/api-docs/

---

## 🧪 Test Client (Real-Time Chat UI)

Open this file in your browser:

👉 **Test Client:**
file:///C:/Users/HP/Desktop/Backend%20chat/chat-backend/test-client/index.html

You can:

* Connect socket
* Create user
* Send messages
* See real-time updates

---

## 📖 API Endpoints

### 👤 Users

#### ➤ Create User

```
POST /users
```

```json
{
  "username": "Amit"
}
```

#### ➤ Get All Users

```
GET /users
```

---

### 💬 Messages

#### ➤ Send Message

```
POST /messages
```

```json
{
  "sender": "Amit",
  "receiver": "Sumit",
  "text": "Hello bro!"
}
```

#### ➤ Get Chat History

```
GET /messages/:user1/:user2
```

---

## 🔌 Socket.io Events

| Event Name       | Description               |
| ---------------- | ------------------------- |
| `join`           | Join private chat room    |
| `sendMessage`    | Send message via socket   |
| `receiveMessage` | Receive real-time message |
| `typing`         | Typing indicator          |
| `onlineUsers`    | Get online users list     |

---

## 🔁 Real-Time Flow

```
Client → socket.emit("sendMessage")
        ↓
Server saves message in MongoDB
        ↓
Server emits "receiveMessage"
        ↓
All clients receive instantly 🚀
```

---

## 🧠 Important Notes

* Username must be unique
* Messages support both username & ObjectId
* Data is stored in MongoDB
* Socket uses room-based communication

---

## 👨‍💻 Author

**Amit Kumar Yadav**
GitHub: https://github.com/amitkumaryadav2672

---


**Built with ❤️ using MERN + Socket.io**
