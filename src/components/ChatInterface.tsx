import React, { useState, useRef, useEffect } from 'react';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import { Message } from '../types/chat';

const initialMessage: Message = {
  id: '1',
  content: 'Hello! I\'m your personal finance assistant. I can help you with budgeting, saving, investing, debt management, and planning for major financial goals. What would you like to discuss today?',
  sender: 'bot',
  timestamp: new Date()
};

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(content);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <main className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <MessageList messages={messages} isTyping={isTyping} />
          <div ref={messagesEndRef} />
        </div>
      </div>
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto">
          <MessageInput onSendMessage={handleSendMessage} />
        </div>
      </div>
    </main>
  );
};

const generateBotResponse = (userMessage: string): string => {
  const message = userMessage.toLowerCase();
  
  if (message.includes('budget')) {
    return 'Great question about budgeting! I recommend the 50/30/20 rule as a starting point: 50% for needs (housing, utilities, groceries), 30% for wants (entertainment, dining out), and 20% for savings and debt repayment. Would you like me to help you create a personalized budget based on your income?';
  }
  
  if (message.includes('save') || message.includes('saving')) {
    return 'Building savings is crucial for financial security! Here are some effective strategies: 1) Automate your savings - set up automatic transfers to your savings account, 2) Start with an emergency fund of 3-6 months of expenses, 3) Use the "pay yourself first" principle, and 4) Look for high-yield savings accounts. What\'s your current savings goal?';
  }
  
  if (message.includes('invest')) {
    return 'Investing is a great way to build long-term wealth! For beginners, I recommend starting with: 1) Low-cost index funds or ETFs for diversification, 2) Contributing to tax-advantaged accounts like 401(k) or IRA, 3) Starting with your risk tolerance in mind, and 4) Investing consistently over time. Do you have an emergency fund established first?';
  }
  
  if (message.includes('debt')) {
    return 'Managing debt effectively is key to financial freedom! Two popular strategies are: 1) Debt Avalanche - pay minimums on all debts, then focus extra payments on the highest interest rate debt, or 2) Debt Snowball - pay minimums on all debts, then focus on the smallest balance first for psychological wins. Which approach appeals to you more?';
  }
  
  if (message.includes('house') || message.includes('mortgage')) {
    return 'Home buying is a major financial decision! Generally, your housing costs shouldn\'t exceed 28% of your gross monthly income. Consider these factors: 1) Down payment (typically 10-20%), 2) Closing costs (2-5% of home price), 3) Property taxes and insurance, 4) Maintenance costs (1-3% annually). What\'s your target home price range?';
  }
  
  if (message.includes('insurance')) {
    return 'Insurance is crucial for protecting your financial future! Essential types include: 1) Health insurance - protects against medical costs, 2) Auto insurance - required by law and protects your assets, 3) Life insurance - especially if you have dependents, 4) Disability insurance - protects your income, and 5) Homeowners/renters insurance. Which type would you like to discuss further?';
  }
  
  return 'That\'s a great question! Personal finance is all about creating a plan that works for your specific situation. I can help you with budgeting, saving strategies, investment planning, debt management, insurance needs, and major purchases like homes or cars. Could you tell me more about your specific financial goals or concerns?';
};

export default ChatInterface;