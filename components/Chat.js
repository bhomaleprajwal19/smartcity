"use client";
import { useEffect, useState } from 'react';
import io from 'socket.io-client';

const socket = io();

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Request all previous messages when the component mounts
    socket.emit('getMessages'); 

    // Listen for all previous messages from the server
    socket.on('chatMessages', (messages) => {
      console.log('Received all messages:', messages);
      setMessages(messages); // Update state with received messages
    });

    // Listen for new messages
    socket.on('chatMessage', (newMessage) => {
      console.log('New message received:', newMessage);
      setMessages((prevMessages) => [...prevMessages, newMessage]); // Add the new message to the state
    });

    return () => {
      socket.off('chatMessages');
      socket.off('chatMessage');
    };
  }, []);

  const handleSendMessage = () => {
    if (message.trim() !== '') {
      console.log('Sending message:', message);
      socket.emit('chatMessage', message); // Emit the message to the server
      setMessage(''); // Clear the input field
    } else {
      console.log('Message is empty');
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 bg-gray-100 rounded-xl shadow-md flex flex-col h-[400px]">
      {/* Message List */}
      <div className="flex-1 overflow-y-auto mb-4">
        {messages.map((msg, index) => (
          <div key={index} className="bg-gray-200 p-3 rounded-xl mb-2 max-w-[80%]">
            {msg.message}
          </div>
        ))}
      </div>
      
      {/* Input Box & Send Button */}
      <div className="flex gap-2">
        <input
          type="text"
          className="flex-1 p-3 border border-gray-300 rounded-md text-lg"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message"
        />
        <button
          onClick={handleSendMessage}
          className="bg-green-500 text-white py-3 px-6 rounded-md hover:bg-green-400 transition duration-300"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
