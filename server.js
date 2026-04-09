const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Swagger Configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Chat App',
      version: '1.0.0',
      description: 'A simple Chat App with REST and Socket.io',
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 5000}`,
      },
    ],
  },
  apis: ['./routes/*.js'],
};

const path = require('path');

// Trust Proxy for Render/Heroku
app.set('trust proxy', 1);

// Standard Middlewares
app.use(cors());
app.use(express.json());

// 🔥 New: Serve Static Files (The Chat UI)
app.use(express.static(path.join(__dirname, 'test-client')));

// Swagger Setup (Must be before main routes)
const specs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  customSiteTitle: "Chat App",
  customCss: `
    .topbar-wrapper .link { display: none !important; }
    .topbar { background-color: #1b1b1b; }
    .topbar-wrapper::before { 
      content: "Chat App"; 
      color: white; 
      font-size: 1.8em; 
      font-weight: bold; 
      margin-right: auto; 
      padding: 10px 0;
    }
  `
}));

// Routes
const userRoutes = require('./routes/userRoutes');
const messageRoutes = require('./routes/messageRoutes')(io);

app.use('/users', userRoutes);
app.use('/messages', messageRoutes);

// Root Route - Loads the Chat UI (index.html)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'test-client', 'index.html'));
});

// 🔥 Pro Feature: Store online users
const onlineUsers = new Map();

// Socket.io Real-Time Logic (From Roadmap)
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Roadmap Step 3: Join User Room & Track Online Status
  socket.on("join", async (identifier) => {
    try {
      const User = require('./models/User');
      const mongoose = require('mongoose');

      // Smart Resolver: Find user so we can join their UNIQUE ID room
      let user;
      if (mongoose.Types.ObjectId.isValid(identifier)) {
        user = await User.findById(identifier);
      } else {
        user = await User.findOne({ username: identifier });
      }

      const roomId = user ? user._id.toString() : identifier;
      socket.join(roomId);
      onlineUsers.set(roomId, socket.id);
      
      console.log(`User ${identifier} joined room: ${roomId}`);
      io.emit("onlineUsers", Array.from(onlineUsers.keys()));
    } catch (err) {
      console.error("Join Error:", err.message);
    }
  });

  // Roadmap Step 4: Send Message via Socket (Instant Update)
  socket.on("sendMessage", async ({ sender, receiver, text }) => {
    try {
      const Message = require('./models/Message');
      const User = require('./models/User');
      const mongoose = require('mongoose');

      const resolveUser = async (id) => {
        if (mongoose.Types.ObjectId.isValid(id)) return await User.findById(id);
        return await User.findOne({ username: id });
      };

      const s = await resolveUser(sender);
      const r = await resolveUser(receiver);

      if (s && r) {
        const newMessage = await Message.create({
          sender: s._id,
          receiver: r._id,
          text: text
        });

        const populated = await Message.findById(newMessage._id).populate('sender receiver', 'username');

        // 🔥 Instant Emit to both users
        io.to(r._id.toString()).emit("receiveMessage", populated);
        io.to(s._id.toString()).emit("receiveMessage", populated);
        
        // Bonus for Task Image legacy support
        io.to(r._id.toString()).to(s._id.toString()).emit("new_message", populated);
      }
    } catch (err) {
      console.error("Socket Error:", err.message);
    }
  });

  // 🔥 Pro Feature: Typing Indicator
  socket.on("typing", ({ senderId, receiverId }) => {
    socket.to(receiverId).emit("typing", { senderId });
  });

  socket.on("disconnect", () => {
    // Remove from online list
    for (let [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
    console.log("User disconnected:", socket.id);
  });
});

// Root Route
app.get('/', (req, res) => {
  res.send('Chat Backend is running! Access API Docs at /api-docs');
});

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger Docs available at http://localhost:${PORT}/api-docs`);
});
