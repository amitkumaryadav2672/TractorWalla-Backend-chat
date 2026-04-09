const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');

module.exports = (io) => {
  /**
   * @swagger
   * components:
   *   schemas:
   *     Message:
   *       type: object
   *       required:
   *         - sender
   *         - receiver
   *         - text
   *       properties:
   *         sender:
   *           type: string
   *           description: The ID or Username of the sender
   *         receiver:
   *           type: string
   *           description: The ID or Username of the receiver
   *         text:
   *           type: string
   *           description: The message text
   *       example:
   *         sender: Amit
   *         receiver: Sumit
   *         text: hello bro how are u
   */

  /**
   * @swagger
   * /messages:
   *   post:
   *     summary: Send a new message
   *     tags: [Messages]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/Message'
   *     responses:
   *       201:
   *         description: The message was successfully sent
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/Message'
   */
  router.post('/', (req, res) => messageController.sendMessage(req, res, io));

  /**
   * @swagger
   * /messages/{user1}/{user2}:
   *   get:
   *     summary: Get chat history between two users
   *     tags: [Messages]
   *     parameters:
   *       - in: path
   *         name: user1
   *         schema:
   *           type: string
   *         required: true
   *         description: The ID of the first user
   *       - in: path
   *         name: user2
   *         schema:
   *           type: string
   *         required: true
   *         description: The ID of the second user
   *     responses:
   *       200:
   *         description: The chat history between the two users
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Message'
   */
  router.get('/:user1/:user2', messageController.getChatAcrossUsers);

  return router;
};
