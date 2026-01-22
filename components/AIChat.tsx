import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, MessageSquare } from 'lucide-react';
import { createChatSession } from '../services/geminiService';
import { ChatMessage } from '../types';
import { WA_NUMBER, DEFAULT_WA_MESSAGE } from '../constants';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Halo! Saya Si Ngangeni. Ada yang bisa saya bantu hari ini? Mau rekomendasi mie yang mantap?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(DEFAULT_WA_MESSAGE)}`;

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const toggleChat = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    
    // Lazy initialize session only when opening for the first time
    if (nextState && !chatSessionRef.current) {
      try {
        chatSessionRef.current = createChatSession();
      } catch (err) {
        console.error("Failed to initialize chat session:", err);
      }
    }
  };

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      if (!chatSessionRef.current) {
        chatSessionRef.current = createChatSession();
      }
      
      const response = await chatSessionRef.current.sendMessage({ message: userMessage });
      const text = response.text;
      
      setMessages(prev => [...prev, { role: 'model', text: text || 'Maaf, saya sedang melamun. Bisa ulangi?' }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'model', text: 'Waduh, koneksi ke dapur lagi terganggu. Tanya via WhatsApp aja ya?' }]);
      // Reset ref so it tries to recreate next time if it was a transient error
      chatSessionRef.current = null;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-[320px] md:w-[380px] h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-stone-100 animate-slideUp">
          {/* Header */}
          <div className="bg-red-600 p-4 text-white flex justify-between items-center shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-red-700 shadow-inner">
                <MessageSquare size={20} fill="currentColor" />
              </div>
              <div>
                <h3 className="font-bold text-sm">Si Ngangeni</h3>
                <p className="text-[10px] text-red-100 uppercase tracking-widest font-bold">Online Asisten</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-red-500 p-1 rounded-full transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-red-600 text-white rounded-br-none' 
                    : 'bg-white text-stone-800 border border-stone-200 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-stone-200 p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2">
                  <Loader2 size={16} className="animate-spin text-red-600" />
                  <span className="text-xs text-stone-500 font-medium italic">Sedang mengetik...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} className="p-3 border-t bg-white flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tanya menu favorit..."
              className="flex-1 bg-stone-100 border-none rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-red-500 transition-all outline-none"
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()}
              className="bg-red-600 text-white p-2 rounded-xl hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              <Send size={18} />
            </button>
          </form>

          {/* Direct WA Support */}
          <div className="p-2 text-center bg-stone-50 border-t">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-green-600 hover:underline uppercase tracking-tighter">
              Beralih ke WhatsApp Admin
            </a>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={toggleChat}
        className={`${
          isOpen ? 'bg-stone-100 text-stone-500' : 'bg-red-600 text-white shadow-2xl scale-110'
        } p-4 rounded-full transition-all hover:scale-125 z-50 group flex items-center gap-2 border-4 border-white`}
      >
        {isOpen ? <X size={28} /> : (
          <>
            <MessageCircle size={28} />
            {!isOpen && <span className="font-bold text-sm pr-2 hidden md:block">Tanya Si Ngangeni</span>}
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-yellow-400"></span>
            </span>
          </>
        )}
      </button>
    </div>
  );
};

export default AIChat;