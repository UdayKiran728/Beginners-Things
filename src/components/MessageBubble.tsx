import React from 'react';
import { Bot, User } from 'lucide-react';
import { Message } from '../types/chat';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isBot = message.sender === 'bot';
  
  return (
    <div className={`flex items-start space-x-3 ${isBot ? '' : 'flex-row-reverse space-x-reverse'}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isBot 
          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white' 
          : 'bg-gradient-to-r from-green-600 to-emerald-600 text-white'
      }`}>
        {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
      </div>
      
      <div className={`flex flex-col space-y-1 max-w-2xl ${isBot ? 'items-start' : 'items-end'}`}>
        <div className={`px-4 py-3 rounded-2xl shadow-sm ${
          isBot 
            ? 'bg-white border border-gray-200 rounded-tl-none' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none'
        }`}>
          <p className={`text-sm leading-relaxed ${isBot ? 'text-gray-800' : 'text-white'}`}>
            {message.content}
          </p>
        </div>
        
        <span className="text-xs text-gray-500 px-2">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
};

export default MessageBubble;