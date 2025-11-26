
import { useState, useRef, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
const MAX_LENGTH = 2000;
interface User {
  id: string;
  name: string;
  email: string;
  online: boolean;
  lastSeen?: string;
}

interface Message {
  id: string;
  text: string;
  timestamp: Date;
  isSent: boolean;
}

interface ChatWindowProps {
  user: User;
}

const ChatWindow = ({ user }: ChatWindowProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: `Hello! This is a secure quantum-safe conversation with ${user.name}.`,
      timestamp: new Date(Date.now() - 300000),
      isSent: false
    },
    {
      id: '2',
      text: 'Hi there! Great to connect securely.',
      timestamp: new Date(Date.now() - 240000),
      isSent: true
    },
    {
      id: '3',
      text: 'How does the quantum encryption work?',
      timestamp: new Date(Date.now() - 180000),
      isSent: false
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length <= MAX_LENGTH) {
      setInputMessage(e.target.value);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || inputMessage.length > MAX_LENGTH) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputMessage,
      timestamp: new Date(),
      isSent: true
    };

    setMessages(prev => [...prev, newMessage]);
    setInputMessage('');
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Chat Header */}
      <div className="bg-white/5 backdrop-blur-lg border-b border-white/10 p-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-slate-900 ${
              user.online ? 'bg-green-500' : 'bg-gray-500'
            }`} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{user.name}</h3>
            <p className="text-sm text-gray-400">
              {user.online ? 'Online' : `Last seen ${user.lastSeen}`}
            </p>
          </div>
          <div className="ml-auto">
            <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-medium">
              🔒 Quantum Encrypted
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isSent ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
              message.isSent
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                : 'bg-white/10 text-white border border-white/20'
            }`}>
              <p className="text-sm">{message.text}</p>
              <p className={`text-xs mt-1 ${
                message.isSent ? 'text-cyan-100' : 'text-gray-400'
              }`}>
                {formatTime(message.timestamp)}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-white/10">
        <form onSubmit={handleSendMessage} className="flex flex-col space-y-1">
          <div className="flex space-x-3">
            <input
              type="text"
              value={inputMessage}
              onChange={handleInputChange}
              placeholder="Type your quantum-safe message..."
              className="flex-1 bg-white/5 border border-white/20 rounded-full px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              maxLength={MAX_LENGTH} // <-- Enforce max length at the input level
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || inputMessage.length > MAX_LENGTH}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-3 rounded-full hover:from-cyan-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
          {/* --- Character Counter --- */}
          <div className="text-right text-xs mt-1" style={{ color: inputMessage.length > MAX_LENGTH ? 'red' : 'gray' }}>
            {inputMessage.length} / {MAX_LENGTH}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
