# 🚀 Chat App - Real-Time MERN Backend

A production-grade chat backend built with the MERN stack (**Node.js, Express, MongoDB**) and **Socket.io** for seamless, real-time private messaging.

## ✨ Key Features
- **⚡ Real-Time Messaging**: Built-in Socket.io architecture using Private Rooms for secure communication.
- **🛡️ Smart Name Resolution**: Flexible API that resolves both Usernames and MongoDB ObjectIds automatically.
- **📊 Interactive API Docs**: Fully branded Swagger UI documentation available at `/api-docs`.
- **🌐 Online Status**: Real-time tracking and broadcasting of online users.
- **✍️ Typing Indicators**: Real-time visual feedback when a user is typing.
- **📁 Data Persistence**: Messages are saved in MongoDB with timestamps for complete chat history.

## 🛠️ Technology Stack
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Real-Time**: Socket.io
- **Documentation**: Swagger UI (OpenAPI 3.0)
- **Validation**: Strict ObjectId and User existence checks

## 🚀 Quick Start

### 1. Installation
```bash
npm install
```

### 2. Configuration
Create a `.env` file in the root directory and add your MongoDB URI:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 3. Run the Server
```bash
npm run dev
```

## 📖 API Documentation
Once the server is running, visit:
👉 **[http://localhost:5000/api-docs](http://localhost:5000/api-docs)**

## 🧪 Testing the Chat
A built-in test client is available at:
`./test-client/index.html` (Open this file in your browser to experience the real-time flow).

## 💬 Socket Events
- `join`: Join a private room using a Name or ID.
- `sendMessage`: Send a message instantly to another user.
- `receiveMessage`: Listen for incoming messages.
- `typing`: Notify others when you are typing.
- `onlineUsers`: Get the current list of online participants.

---
Built with ❤️ by Amit
