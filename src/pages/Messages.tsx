import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, Button, Input } from '../components/UI';
import { 
  Search, Send, Phone, Video, Info, 
  ArrowLeft, MoreVertical, Paperclip, Smile,
  CheckCheck, Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const contacts = [
  { id: '1', name: 'Principal Henderson', role: 'Administration', lastMsg: 'The assembly starts at 9am...', time: '10:45 AM', avatar: 'PH', unread: 2, status: 'online' },
  { id: '2', name: 'Mrs. Whitaker', role: 'English Teacher', lastMsg: 'Great job on your essay!', time: 'Yesterday', avatar: 'MW', unread: 0, status: 'offline' },
  { id: '3', name: 'Coach Miller', role: 'Physical Education', lastMsg: 'Practice is cancelled today.', time: 'Monday', avatar: 'CM', unread: 0, status: 'online' },
  { id: '4', name: 'Academic Office', role: 'Updates', lastMsg: 'Your report card is ready.', time: '2 days ago', avatar: 'AO', unread: 0, status: 'offline' },
];

const initialMessages = [
  { id: 1, text: "Good morning! Just a reminder about the school assembly.", sender: 'them', time: '10:42 AM' },
  { id: 2, text: "The theme is 'Innovation in Education'.", sender: 'them', time: '10:43 AM' },
  { id: 3, text: "Thanks for the reminder! I'll be there on time.", sender: 'me', time: '10:45 AM' },
];

export default function Messages() {
  const navigate = useNavigate();
  const [activeChat, setActiveChat] = useState(contacts[0]);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [isListVisible, setIsListVisible] = useState(true);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const newMsg = {
      id: Date.now(),
      text: input,
      sender: 'me' as const,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages([...messages, newMsg]);
    setInput('');
  };

  return (
    <div className="h-screen bg-accent lg:p-6 overflow-hidden flex">
      <div className="max-w-7xl mx-auto w-full bg-white lg:rounded-[2rem] shadow-soft flex overflow-hidden border border-gray-100">
        
        {/* Sidebar: Conversation List */}
        <aside className={`
          w-full lg:w-96 flex flex-col border-r border-gray-100 transition-all
          ${!isListVisible ? 'hidden lg:flex' : 'flex'}
        `}>
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate(-1)}
                className="p-2 -ml-2 text-gray-400 hover:text-primary transition-colors"
              >
                <ArrowLeft size={24} />
              </button>
              <h1 className="text-2xl font-bold">Messages</h1>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search chats..." 
                className="w-full pl-10 pr-4 py-3 bg-accent rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-2 pb-6">
            {contacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => {
                  setActiveChat(contact);
                  if (window.innerWidth < 1024) setIsListVisible(false);
                }}
                className={`
                  w-full flex items-center gap-4 p-4 rounded-2xl transition-all mb-1
                  ${activeChat.id === contact.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-accent'}
                `}
              >
                <div className="relative">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm ${activeChat.id === contact.id ? 'bg-white/20' : 'bg-primary/10 text-primary'}`}>
                    {contact.avatar}
                  </div>
                  {contact.status === 'online' && (
                    <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="flex justify-between items-baseline mb-0.5">
                    <p className={`font-bold truncate ${activeChat.id === contact.id ? 'text-white' : 'text-gray-900'}`}>{contact.name}</p>
                    <span className={`text-[10px] font-medium ${activeChat.id === contact.id ? 'text-white/70' : 'text-gray-400'}`}>{contact.time}</span>
                  </div>
                  <p className={`text-xs truncate ${activeChat.id === contact.id ? 'text-white/80' : 'text-gray-500'}`}>{contact.lastMsg}</p>
                </div>
                {contact.unread > 0 && activeChat.id !== contact.id && (
                  <div className="w-5 h-5 bg-secondary text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                    {contact.unread}
                  </div>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Chat Window */}
        <main className={`
          flex-1 flex flex-col transition-all
          ${isListVisible ? 'hidden lg:flex' : 'flex'}
        `}>
          {/* Chat Header */}
          <header className="h-20 px-6 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsListVisible(true)} className="lg:hidden p-2 text-gray-400">
                <ArrowLeft size={24} />
              </button>
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                {activeChat.avatar}
              </div>
              <div>
                <h2 className="font-bold text-gray-900 leading-none mb-1">{activeChat.name}</h2>
                <div className="flex items-center gap-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${activeChat.status === 'online' ? 'bg-green-500' : 'bg-gray-300'}`} />
                  <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">
                    {activeChat.status === 'online' ? 'Online' : 'Offline'}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-400 hover:text-primary transition-colors hidden sm:block"><Phone size={20} /></button>
              <button className="p-2 text-gray-400 hover:text-primary transition-colors hidden sm:block"><Video size={20} /></button>
              <button className="p-2 text-gray-400 hover:text-primary transition-colors"><MoreVertical size={20} /></button>
            </div>
          </header>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-accent/20">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                <div className={`
                  max-w-[80%] p-4 rounded-2xl shadow-sm text-sm
                  ${msg.sender === 'me' ? 'bg-primary text-white rounded-tr-sm' : 'bg-white text-gray-800 rounded-tl-sm'}
                `}>
                  {msg.text}
                </div>
                <div className="flex items-center gap-2 mt-1.5 px-1">
                  <span className="text-[10px] text-gray-400 font-medium">{msg.time}</span>
                  {msg.sender === 'me' && <CheckCheck size={14} className="text-primary" />}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <footer className="p-4 lg:p-6 border-t border-gray-100 bg-white">
            <form onSubmit={handleSend} className="flex items-center gap-4 bg-accent p-2 rounded-2xl">
              <button type="button" className="p-2 text-gray-400 hover:text-primary"><Smile size={20} /></button>
              <button type="button" className="p-2 text-gray-400 hover:text-primary"><Paperclip size={20} /></button>
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 bg-transparent border-none outline-none text-sm py-2 px-1"
              />
              <Button size="sm" className="rounded-xl px-4 py-2 bg-primary">
                <Send size={18} />
              </Button>
            </form>
          </footer>
        </main>
      </div>
    </div>
  );
}
