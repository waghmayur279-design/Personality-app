
import React, { useState, useRef, useEffect } from 'react';
import type { Profile, ChatMessage } from '../types';
import { getChatbotResponse } from '../services/geminiService';
import { SendIcon } from './icons/SendIcon';
import { PERSONALITY_COLORS, PERSONALITY_TEXT_COLORS } from '../constants';

interface ChatbotProps {
  profile: Profile;
}

const Chatbot: React.FC<ChatbotProps> = ({ profile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const colorClass = PERSONALITY_COLORS[profile.color];
  const textColorClass = PERSONALITY_TEXT_COLORS[profile.color];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    try {
        const chatHistoryForAPI = messages.map(msg => ({
            role: msg.sender === 'user' ? 'user' as const : 'model' as const,
            message: msg.text,
        }));
      const botResponseText = await getChatbotResponse(profile, input, chatHistoryForAPI);
      const botMessage: ChatMessage = { sender: 'bot', text: botResponseText };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chatbot error:', error);
      const errorMessage: ChatMessage = { sender: 'bot', text: 'Sorry, I encountered an error. Please try again.' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[80vh] max-h-[700px] bg-gray-800/50 rounded-xl overflow-hidden sticky top-24">
        <div className={`p-4 border-b border-gray-700`}>
            <h3 className="text-lg font-bold">Ask <span className={textColorClass}>{profile.name}</span></h3>
            <p className="text-sm text-gray-400">Chat with an AI version of {profile.name}.</p>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => (
                <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.sender === 'bot' && (
                        <div className={`w-8 h-8 rounded-full ${colorClass} flex-shrink-0 flex items-center justify-center font-bold`}>
                            {profile.name.charAt(0)}
                        </div>
                    )}
                    <div className={`max-w-[80%] p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-cyan-500 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`}>
                        <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                    </div>
                </div>
            ))}
             {isLoading && (
                <div className="flex items-end gap-2 justify-start">
                    <div className={`w-8 h-8 rounded-full ${colorClass} flex-shrink-0 flex items-center justify-center font-bold`}>
                        {profile.name.charAt(0)}
                    </div>
                    <div className="p-3 rounded-2xl bg-gray-700 text-gray-200 rounded-bl-none">
                        <div className="flex items-center gap-2">
                           <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-0"></span>
                           <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-150"></span>
                           <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-300"></span>
                        </div>
                    </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>
        <div className="p-4 border-t border-gray-700">
            <div className="flex items-center gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={`e.g., How do I apologize to you?`}
                    className="flex-1 bg-gray-700 border-gray-600 rounded-full py-2 px-4 text-white focus:ring-2 focus:ring-cyan-500 focus:outline-none transition"
                    disabled={isLoading}
                />
                <button onClick={handleSend} disabled={isLoading || !input.trim()} className="bg-cyan-500 text-white rounded-full p-2 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors flex-shrink-0">
                    <SendIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    </div>
  );
};

export default Chatbot;
