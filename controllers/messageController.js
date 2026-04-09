const mongoose = require('mongoose');
const Message = require('../models/Message');
const User = require('../models/User');

// Helper to find a user by ID or Username
const resolveUser = async (identifier) => {
  if (mongoose.Types.ObjectId.isValid(identifier)) {
    return await User.findById(identifier);
  }
  return await User.findOne({ username: identifier });
};

exports.sendMessage = async (req, res, io) => {
  try {
    const { sender, receiver, text } = req.body;

    // 1. Resolve & Validate Sender
    const senderUser = await resolveUser(sender);
    if (!senderUser) {
      return res.status(404).json({ message: `Sender user not found: "${sender}". Please create this user first!` });
    }

    // 2. Resolve & Validate Receiver
    const receiverUser = await resolveUser(receiver);
    if (!receiverUser) {
      return res.status(404).json({ message: `Receiver user not found: "${receiver}". Please create this user first!` });
    }

    // 3. Create & Save Message
    const message = new Message({
      sender: senderUser._id,
      receiver: receiverUser._id,
      text: text
    });
    
    await message.save();
    
    // 4. Populate for Response & Socket
    const populatedMessage = await Message.findById(message._id).populate('sender receiver', 'username');
    
    // Emit only to participants' rooms
    // Requirement from Image: 'new_message'
    // Requirement from Roadmap: 'receiveMessage'
    io.to(senderUser._id.toString()).to(receiverUser._id.toString()).emit('receiveMessage', populatedMessage);
    io.to(senderUser._id.toString()).to(receiverUser._id.toString()).emit('new_message', populatedMessage);
    
    res.status(201).json(populatedMessage);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getChatAcrossUsers = async (req, res) => {
  try {
    const { user1, user2 } = req.params;

    // 1. Resolve & Validate both users
    const u1 = await resolveUser(user1);
    if (!u1) return res.status(404).json({ message: `User 1 not found: "${user1}"` });

    const u2 = await resolveUser(user2);
    if (!u2) return res.status(404).json({ message: `User 2 not found: "${user2}"` });

    // 2. Query using resolved ObjectIDs
    const messages = await Message.find({
      $or: [
        { sender: u1._id, receiver: u2._id },
        { sender: u2._id, receiver: u1._id }
      ]
    }).sort({ createdAt: 1 }).populate('sender receiver', 'username');
    
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
