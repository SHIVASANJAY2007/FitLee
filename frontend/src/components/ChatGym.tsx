"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Dumbbell,
  Apple,
  Brain,
  Zap,
  Sparkles,
  Save,
  Send,
  Loader2,
  User,
} from "lucide-react";

// ✅ Define message & session types
interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatSession {
  id: number;
  messages: Message[];
  timestamp: string;
}

// ✅ Advanced Features
const advancedFeatures = [
  { name: "Workout Analysis", icon: Dumbbell, placeholder: "Describe your workout…" },
  { name: "Nutrition Planning", icon: Apple, placeholder: "Enter your meal details…" },
  { name: "Recovery Optimization", icon: Zap, placeholder: "Tell me about your sleep & recovery…" },
  { name: "Progress Tracking (NFT Rewards)", icon: Sparkles, placeholder: "Log your progress update…" },
];

// ✅ AI Personalities
const aiPersonalities = [
  { id: "motivator", name: "Motivational Coach", style: "🔥 Energetic & Encouraging" },
  { id: "professional", name: "Professional Trainer", style: "📋 Structured & Practical" },
  { id: "scientist", name: "Sports Scientist", style: "🔬 Data-Driven & Precise" },
  { id: "friend", name: "Fitness Buddy", style: "😊 Friendly & Relatable" },
];

export default function ChatGym() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Welcome to ChatGym AI 💪 Your fitness journey starts here! Which area do you want to focus on today?" },
  ]);
  const [input, setInput] = useState("");
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSession, setActiveSession] = useState<number>(Date.now());
  const [isTyping, setIsTyping] = useState(false);
  const [mode, setMode] = useState("chat");
  const [personality, setPersonality] = useState("motivator");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // ✅ Scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Save session in sidebar
  const saveSession = () => {
    const newSession: ChatSession = {
      id: activeSession,
      messages,
      timestamp: new Date().toLocaleString(),
    };
    setSessions([...sessions, newSession]);
  };

  // ✅ Switch AI Personality
  const switchPersonality = (id: string) => {
    setPersonality(id);
    setMessages([
      { role: "assistant", content: `You are now chatting with the ${id} mode 🤖` },
    ]);
  };

  // ✅ Send message to OpenAI API
  const sendMessage = async () => {
  if (!input.trim()) return;

  const userMessage: Message = { role: "user", content: input };
  setMessages((prev) => [...prev, userMessage]);
  setInput("");

  try {
    // 🔥 Call your backend instead of OpenAI directly
    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: `${aiPersonalities.find((p) => p.id === personality)?.name} | ${aiPersonalities.find((p) => p.id === personality)?.style}\n\n${input}`,
      }),
    });

    const data = await response.json();
    const reply = data.reply || "⚠️ Sorry, I couldn’t generate a response.";

    const assistantMessage: Message = { role: "assistant", content: reply };
    setMessages((prev) => [...prev, assistantMessage]);
  } catch (error) {
    console.error("Chat error:", error);
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "⚠️ Server error. Please try again later." },
    ]);
  }
};


  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* ✅ Sidebar */}
      <div className="w-72 bg-gray-950 border-r border-gray-800 p-4 overflow-y-auto">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Bot className="w-5 h-5 text-green-400" /> ChatGym AI
        </h2>

        {/* AI Personalities */}
        <div className="mb-6">
          <h3 className="text-sm text-gray-400 mb-2">AI Personalities</h3>
          <div className="space-y-2">
            {aiPersonalities.map((p) => (
              <button
                key={p.id}
                onClick={() => switchPersonality(p.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition ${
                  personality === p.id ? "bg-green-600" : "bg-gray-800 hover:bg-gray-700"
                }`}
              >
                <div className="font-medium">{p.name}</div>
                <div className="text-xs text-gray-300">{p.style}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Sessions */}
        <div>
          <h3 className="text-sm text-gray-400 mb-2">Saved Sessions</h3>
          <div className="space-y-2">
            {sessions.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setActiveSession(s.id);
                  setMessages(s.messages);
                }}
                className="w-full text-left px-3 py-2 rounded-lg text-sm bg-gray-800 hover:bg-gray-700"
              >
                Session {s.id} – {s.timestamp}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ✅ Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-800 flex items-center justify-between">
          <h2 className="font-bold">
            {aiPersonalities.find((p) => p.id === personality)?.name}
          </h2>
          <button
            onClick={saveSession}
            className="flex items-center gap-1 px-3 py-1 bg-green-600 rounded-lg text-sm hover:bg-green-700 transition"
          >
            <Save className="w-4 h-4" /> Save Session
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-4 py-2 rounded-2xl max-w-xs ${
                  msg.role === "user"
                    ? "bg-green-600 text-white"
                    : "bg-gray-800 text-gray-100"
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex justify-start text-gray-400 text-sm">
              <Loader2 className="w-4 h-4 animate-spin mr-2" /> Typing…
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-800">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type your message..."
              className="flex-1 bg-gray-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
            />
            <button
              onClick={sendMessage}
              className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg transition"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
