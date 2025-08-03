import { Server } from 'socket.io';
import connect from '../../../lib/connect'; // Import the connect function for MongoDB
import mongoose from 'mongoose';

// Define the message schema for MongoDB
const messageSchema = new mongoose.Schema({
  message: String,
  timestamp: { type: Date, default: Date.now },
});

// Create the message model
const Message = mongoose.models.Message || mongoose.model('Message', messageSchema);

export async function POST(req) {
  const server = req.socket.server;

  // Initialize Socket.IO server if it's not initialized yet
  if (!server.io) {
    const io = new Server(server, {
      cors: {
        origin: '*', // Allow connections from any origin (adjust for security)
      },
    });

    server.io = io;

    io.on('connection', (socket) => {
      console.log('A user connected');

      // Fetch and send all previous messages to the connected client
      socket.on('getMessages', async () => {
        try {
          await connect(); // Ensure the database is connected
          const messages = await Message.find().sort({ timestamp: 1 }); // Retrieve messages from the database
          socket.emit('chatMessages', messages); // Send the messages to the client
        } catch (error) {
          console.error('Error retrieving messages:', error.message);
        }
      });

      // Handle a new chat message sent by the client
      socket.on('chatMessage', async (msg) => {
        try {
          await connect(); // Ensure the database is connected
          const newMessage = new Message({
            message: msg,
          });
          await newMessage.save(); // Save the message to the database

          // Broadcast the new message to all clients
          io.emit('chatMessage', newMessage);
        } catch (error) {
          console.error('Error saving message:', error.message);
        }
      });

      socket.on('disconnect', () => {
        console.log('User disconnected');
      });
    });
  }

  return new Response('Socket.io server initialized');
}
