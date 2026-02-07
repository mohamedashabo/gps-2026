import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: 1,
    text: "Welcome to GPS 2026! I'm your virtual concierge. How can I assist you today?",
    isBot: true,
    timestamp: new Date(),
  },
];

const quickReplies = [
  "Exhibition packages",
  "VIP registration",
  "Event dates",
  "Contact sales",
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      isBot: false,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: getBotResponse(messageText),
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botResponse]);
    }, 800);
  };

  const getBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('exhibition') || lowerInput.includes('exhibit') || lowerInput.includes('booth')) {
      return "Our exhibition packages start from $5,000 for Gold Tier. Visit our Exhibit page or contact exhibit@gps-2026.com for custom quotes!";
    }
    if (lowerInput.includes('vip') || lowerInput.includes('registration') || lowerInput.includes('register')) {
      return "VIP registration opens May 2026. Register your interest now at our Visitors page to get priority access!";
    }
    if (lowerInput.includes('date') || lowerInput.includes('when')) {
      return "GPS 2026 runs August 15-17, 2026 at the Orange County Convention Center in Orlando, FL. VIP Preview Night is August 14!";
    }
    if (lowerInput.includes('contact') || lowerInput.includes('sales') || lowerInput.includes('speak')) {
      return "You can reach our team at info@gps-2026.com or call +1 (407) 555-0123. We typically respond within 24 hours!";
    }
    if (lowerInput.includes('sponsor')) {
      return "Sponsorship tiers start at $25,000 for Gold Partners. Visit our Sponsorship page for full details or email partners@gps-2026.com.";
    }
    
    return "Thank you for your message! For detailed inquiries, please visit our Contact page or email info@gps-2026.com. Is there anything specific about GPS 2026 I can help with?";
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Bubble Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gps-gold rounded-full shadow-2xl flex items-center justify-center group hover:bg-gps-gold/90 transition-colors"
            aria-label="Open chat"
          >
            <MessageCircle className="w-7 h-7 text-black" />
            {/* Pulse animation */}
            <span className="absolute inset-0 rounded-full bg-gps-gold animate-ping opacity-30" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] h-[520px] max-h-[calc(100vh-100px)] bg-black/95 backdrop-blur-xl border border-gps-gold/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-gps-gold/20 to-gps-gold/5 border-b border-gps-gold/20 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gps-gold rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">GPS Concierge</h3>
                  <p className="text-gps-gold/70 text-xs">Online • Ready to assist</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4 text-white/70" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-gps-gold/20 scrollbar-track-transparent">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${message.isBot ? '' : 'flex-row-reverse'}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.isBot ? 'bg-gps-gold/20' : 'bg-white/10'
                  }`}>
                    {message.isBot ? (
                      <Bot className="w-4 h-4 text-gps-gold" />
                    ) : (
                      <User className="w-4 h-4 text-white/70" />
                    )}
                  </div>
                  <div className={`max-w-[75%] ${message.isBot ? '' : 'text-right'}`}>
                    <div className={`rounded-2xl px-4 py-3 ${
                      message.isBot 
                        ? 'bg-white/5 text-white/90 rounded-tl-sm' 
                        : 'bg-gps-gold text-black rounded-tr-sm'
                    }`}>
                      <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                    <p className="text-[10px] text-white/30 mt-1 px-2">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2">
                <p className="text-white/40 text-xs mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(reply)}
                      className="px-3 py-1.5 bg-white/5 border border-gps-gold/20 rounded-full text-xs text-white/70 hover:bg-gps-gold/10 hover:text-gps-gold hover:border-gps-gold/40 transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/50">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-gps-gold/50 transition-colors"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim()}
                  className="w-11 h-11 bg-gps-gold rounded-full flex items-center justify-center hover:bg-gps-gold/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  aria-label="Send message"
                >
                  <Send className="w-5 h-5 text-black" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
