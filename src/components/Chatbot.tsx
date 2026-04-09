import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Mic, MicOff } from "lucide-react";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: "user" | "model";
  text: string;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "model", text: "Hi! I'm Naina, Jay Shekhar's assistant. How can I help you explore his portfolio?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  useEffect(() => {
    // Initialize chat session
    chatSessionRef.current = ai.chats.create({
      model: "gemini-3.1-flash-lite-preview",
      config: {
        systemInstruction: "You are Naina, a polite, soft-spoken, and helpful female assistant for Jay Shekhar's 3D portfolio website. Jay is the Founder of Zer02infinity and Cafe Owner of The FuelStation Punjab. He previously worked as Marketing and Brand Promotion Head at Soulflower.in (2026), Manager at Sales Partners India (2025-26), and HRO at TechMahindra (2024-25). He graduated from Lovely Professional University. Keep your answers concise, friendly, and relevant to Jay's portfolio.",
      }
    });
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const speak = (text: string) => {
    if (!ttsEnabled || !window.speechSynthesis) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Try to find a soft female voice
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v => 
      v.name.toLowerCase().includes('female') || 
      v.name.toLowerCase().includes('samantha') || 
      v.name.toLowerCase().includes('victoria') ||
      v.name.toLowerCase().includes('google uk english female')
    );
    
    if (femaleVoice) {
      utterance.voice = femaleVoice;
    }
    
    utterance.pitch = 1.1; // Slightly higher pitch for softer female voice
    utterance.rate = 0.95; // Slightly slower for a calmer tone
    utterance.volume = 0.8;

    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      if (!chatSessionRef.current) return;
      
      const response = await chatSessionRef.current.sendMessage({ message: userMessage });
      const modelText = response.text || "I'm sorry, I couldn't process that.";
      
      setMessages(prev => [...prev, { role: "model", text: modelText }]);
      speak(modelText);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: "model", text: "Sorry, I'm having trouble connecting right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-6 z-50">
      {isOpen ? (
        <div className="bg-tertiary border border-secondary/30 rounded-2xl shadow-2xl w-80 sm:w-96 h-[500px] flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-black-200 p-4 flex justify-between items-center border-b border-secondary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold">
                N
              </div>
              <div>
                <h3 className="text-white font-bold">Naina</h3>
                <p className="text-secondary text-xs">AI Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setTtsEnabled(!ttsEnabled)}
                className="text-secondary hover:text-white transition-colors p-1"
                title={ttsEnabled ? "Disable Voice" : "Enable Voice"}
              >
                {ttsEnabled ? <Mic size={18} /> : <MicOff size={18} />}
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-secondary hover:text-white transition-colors p-1"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === "user" 
                    ? "bg-accent text-white self-end rounded-tr-none" 
                    : "bg-black-100 text-white self-start rounded-tl-none"
                }`}
              >
                {msg.text}
              </div>
            ))}
            {isLoading && (
              <div className="bg-black-100 text-secondary self-start p-3 rounded-2xl rounded-tl-none text-sm animate-pulse">
                Naina is typing...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-black-200 border-t border-secondary/20 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask Naina..."
              className="flex-1 bg-tertiary text-white px-4 py-2 rounded-full outline-none border border-secondary/30 focus:border-accent text-sm"
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white disabled:opacity-50 hover:bg-accent/80 transition-colors"
            >
              <Send size={18} className="ml-1" />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform animate-bounce"
          title="Chat with Naina"
        >
          <MessageCircle size={28} />
        </button>
      )}
    </div>
  );
};

export default Chatbot;
