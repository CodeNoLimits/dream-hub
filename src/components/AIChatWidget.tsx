'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, User, Trash2, Upload, Mic, MicOff, Image as ImageIcon } from 'lucide-react';
import Markdown from 'react-markdown';
import { cn } from '@/lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  image?: string;
  timestamp: number;
}

export function AIChatWidget({ projectId, contextContent, docType }: {
  projectId?: string;
  contextContent?: string;
  docType?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: `Welcome. I am the AI Guardian for **${projectId || 'this space'}**. I can analyze text and images. Ask me anything.`, timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Persist chat
  useEffect(() => {
    if (projectId) {
      const saved = localStorage.getItem(`chat-${projectId}`);
      if (saved) {
        try { setMessages(JSON.parse(saved)); } catch { /* ignore */ }
      }
    }
  }, [projectId]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    if (projectId && messages.length > 1) {
      localStorage.setItem(`chat-${projectId}`, JSON.stringify(messages));
    }
  }, [messages, projectId]);

  const handleSend = async () => {
    if (!input.trim() && !attachedImage) return;

    const userMsg: Message = { role: 'user', content: input, image: attachedImage || undefined, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    const currentImage = attachedImage;
    setInput('');
    setAttachedImage(null);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: currentInput,
          imageBase64: currentImage || undefined,
          context: contextContent
            ? `Document Type: ${docType || 'general'}\n${contextContent.slice(0, 8000)}`
            : undefined,
        }),
      });

      const data = await response.json();
      const aiMsg: Message = {
        role: 'assistant',
        content: data.text || data.error || 'No response',
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'Connection to AI momentarily disrupted. Please try again.',
        timestamp: Date.now(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAttachedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleMic = () => {
    if (!('webkitSpeechRecognition' in window)) return;

    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'fr-FR';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInput(prev => prev + ' ' + transcript);
    };

    recognition.start();
  };

  const clearChat = () => {
    const initial: Message[] = [
      { role: 'assistant', content: `Chat cleared. Ready for new questions about **${projectId || 'this space'}**.`, timestamp: Date.now() }
    ];
    setMessages(initial);
    if (projectId) localStorage.removeItem(`chat-${projectId}`);
  };

  return (
    <>
      {/* Toggle */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          'fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-nano-gold to-amber-600 text-black flex items-center justify-center shadow-[0_0_30px_rgba(255,215,0,0.3)] z-50',
          isOpen && 'hidden'
        )}
      >
        <MessageSquare className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-8 right-8 w-[420px] max-w-[calc(100vw-2rem)] h-[620px] max-h-[calc(100vh-6rem)] bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_8px_60px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden z-50"
          >
            {/* Header */}
            <div className="h-14 border-b border-white/10 flex items-center justify-between px-5 bg-white/[0.03]">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-nano-gold animate-pulse" />
                <span className="font-serif text-nano-gold tracking-wide text-sm">AI Guardian</span>
                <span className="text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                  Multimodal
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button onClick={clearChat} className="text-gray-500 hover:text-red-400 transition-colors p-1" title="Clear chat">
                  <Trash2 className="w-4 h-4" />
                </button>
                <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4" ref={scrollRef}>
              {messages.map((msg, idx) => (
                <div key={idx} className={cn('flex gap-3', msg.role === 'user' ? 'flex-row-reverse' : '')}>
                  <div className={cn(
                    'w-7 h-7 rounded-full flex items-center justify-center shrink-0',
                    msg.role === 'assistant' ? 'bg-nano-gold/10 text-nano-gold border border-nano-gold/20' : 'bg-white/10 text-white'
                  )}>
                    {msg.role === 'assistant' ? <Bot size={14} /> : <User size={14} />}
                  </div>
                  <div className={cn(
                    'p-3 rounded-2xl max-w-[80%] text-sm leading-relaxed',
                    msg.role === 'assistant' ? 'bg-white/5 text-gray-200' : 'bg-nano-gold text-black font-medium'
                  )}>
                    {msg.image && (
                      <div className="mb-2 rounded-lg overflow-hidden border border-white/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={msg.image} alt="Attached" className="max-h-32 object-cover rounded-lg" />
                      </div>
                    )}
                    {msg.role === 'assistant' ? (
                      <div className="prose prose-invert prose-sm max-w-none prose-p:my-1 prose-headings:my-2 prose-code:text-nano-gold prose-code:bg-white/10 prose-code:px-1 prose-code:rounded prose-strong:text-white prose-a:text-nano-gold">
                        <Markdown>{msg.content}</Markdown>
                      </div>
                    ) : msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-7 h-7 rounded-full bg-nano-gold/10 flex items-center justify-center shrink-0">
                    <Bot size={14} className="text-nano-gold" />
                  </div>
                  <div className="bg-white/5 p-3 rounded-2xl flex gap-1">
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Image preview */}
            {attachedImage && (
              <div className="px-4 pb-2 flex items-center gap-2">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={attachedImage} alt="Preview" className="w-12 h-12 rounded-lg object-cover border border-white/10" />
                  <button
                    onClick={() => setAttachedImage(null)}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center"
                  >
                    <X className="w-2.5 h-2.5 text-white" />
                  </button>
                </div>
                <span className="text-xs text-gray-500">Image attached</span>
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-white/10 bg-black/40">
              <div className="flex items-center gap-2">
                <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleImageUpload} />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  title="Upload image"
                >
                  <ImageIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={handleMic}
                  className={cn(
                    'p-2 rounded-lg transition-all',
                    isListening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'text-gray-500 hover:text-white hover:bg-white/5'
                  )}
                  title="Voice input"
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                  placeholder="Text, image, or voice..."
                  className="flex-grow bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-nano-gold/50 transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={(!input.trim() && !attachedImage) || isLoading}
                  className="p-2 bg-nano-gold rounded-lg text-black hover:bg-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
