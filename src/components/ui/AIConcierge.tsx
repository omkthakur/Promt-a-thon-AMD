"use client";

import React, { useState, useRef, useEffect } from "react";
import { Sparkles, X, Send, User, Bot, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { sendChatMessage, ChatMessage } from "@/app/actions/chat";

export const AIConcierge = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState("");
  const [isPending, setIsPending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "model", content: "Hello! I'm your AeroRetail AI Assistant. How can I help you find the perfect product today?" }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isPending) return;

    const newMessages: ChatMessage[] = [...messages, { role: "user", content: inputMessage }];
    setMessages(newMessages);
    setInputMessage("");
    setIsPending(true);

    try {
      const response = await sendChatMessage(newMessages);
      setMessages([...newMessages, { role: "model", content: response.text }]);
    } catch (err) {
      setMessages([...newMessages, { role: "model", content: "An error occurred connecting to the server." }]);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50 pulse-glow rounded-full"
          >
            <button
              onClick={() => setIsOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-2xl flex items-center gap-2 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-all"
              aria-label="Open AI Assistant"
              aria-expanded="false"
              aria-controls="ai-concierge-panel"
            >
              <Sparkles className="w-6 h-6" />
              <span className="font-semibold hidden sm:inline-block pr-2">AI Assistant</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            id="ai-concierge-panel"
            className="fixed bottom-6 right-6 z-50 w-[350px] h-[550px] sm:w-[400px] sm:h-[600px] glass rounded-2xl shadow-2xl flex flex-col border border-border/50 overflow-hidden"
            role="dialog"
            aria-label="AI Concierge Assistant"
          >
            <div className="bg-blue-600/20 backdrop-blur-md border-b border-white/5 p-4 flex justify-between items-center shadow-lg">
              <div className="flex items-center gap-2 text-blue-100 font-bold">
                <Sparkles className="w-5 h-5 text-blue-400" />
                Aero AI Concierge
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/10 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label="Close AI Assistant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-background/50 scroll-smooth" ref={scrollRef}>
              {messages.map((msg, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={idx} 
                  className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "self-end flex-row-reverse" : "self-start"}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === "user" ? "bg-blue-600" : "bg-zinc-800 border border-zinc-700"}`}>
                    {msg.role === "user" ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-emerald-400" />}
                  </div>
                  <div className={`p-3 rounded-2xl text-sm leading-relaxed ${msg.role === "user" ? "bg-blue-600 text-white rounded-tr-sm" : "bg-zinc-800/80 border border-zinc-700 text-zinc-100 rounded-tl-sm w-full prose prose-invert prose-p:my-0 prose-strong:text-blue-300"}`}>
                    {/* Basic markdown parsing for bold text returned by Gemini */}
                    <span dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                  </div>
                </motion.div>
              ))}
              
              {isPending && (
                <div className="flex gap-3 self-start max-w-[80%]">
                  <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="p-3 bg-zinc-800/50 border border-zinc-700 rounded-2xl rounded-tl-sm flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                    <span className="text-xs text-muted-foreground font-medium animate-pulse">Assistant is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-3 bg-background border-t border-border/50">
              <form onSubmit={handleSend} className="relative flex items-center">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  disabled={isPending}
                  placeholder="Ask about our inventory..."
                  className="w-full bg-muted/50 border border-border/50 rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-all shadow-inner"
                  aria-label="Chat Message Input"
                />
                <button
                  type="submit"
                  disabled={!inputMessage.trim() || isPending}
                  className="absolute right-2 p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 text-white rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 shadow-md"
                  aria-label="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
