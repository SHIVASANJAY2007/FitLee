"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Sparkles,
  Save,
  Send,
  Flame,
  ClipboardList,
  FlaskConical,
  Smile,
} from "lucide-react";
import { API_BASE, authHeaders } from "../api";
import { PillTabs } from "./ui/PillTabs";
import { Typewriter } from "./ui/Typewriter";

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

// ✅ AI Personalities
const aiPersonalities = [
  { id: "motivator", name: "Motivational Coach", style: "Energetic & Encouraging", icon: Flame },
  { id: "professional", name: "Professional Trainer", style: "Structured & Practical", icon: ClipboardList },
  { id: "scientist", name: "Sports Scientist", style: "Data-Driven & Precise", icon: FlaskConical },
  { id: "friend", name: "Fitness Buddy", style: "Friendly & Relatable", icon: Smile },
];

export default function ChatGym() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Welcome to ChatGym AI. Your fitness journey starts here! Which area do you want to focus on today?" },
  ]);
  const [input, setInput] = useState("");
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSession, setActiveSession] = useState<number>(Date.now());
  const [isTyping, setIsTyping] = useState(false);
  const [personality, setPersonality] = useState("motivator");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // ✅ Scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ Save session in sidebar (replace if it already exists, otherwise add)
  const saveSession = () => {
    const newSession: ChatSession = {
      id: activeSession,
      messages,
      timestamp: new Date().toLocaleString(),
    };
    setSessions((prev) => {
      const exists = prev.some((s) => s.id === activeSession);
      return exists ? prev.map((s) => (s.id === activeSession ? newSession : s)) : [...prev, newSession];
    });
  };

  // ✅ Start a fresh conversation with a unique session id
  const newChat = () => {
    setActiveSession(Date.now());
    setMessages([
      { role: "assistant", content: "Welcome to ChatGym AI. Your fitness journey starts here! Which area do you want to focus on today?" },
    ]);
  };

  // ✅ Switch AI Personality
  const switchPersonality = (id: string) => {
    setPersonality(id);
    setMessages([
      { role: "assistant", content: `You are now chatting with the ${aiPersonalities.find((p) => p.id === id)?.name ?? id} mode.` },
    ]);
  };

  // ✅ Send message to OpenAI API
  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      // 🔥 Call your backend instead of OpenAI directly
      const token = localStorage.getItem("fitlee_token");
      const response = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: authHeaders(token),
        body: JSON.stringify({
          message: `${aiPersonalities.find((p) => p.id === personality)?.name} | ${aiPersonalities.find((p) => p.id === personality)?.style}\n\n${input}`,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || data.message || "Chat request failed");
      }
      const reply = data.reply || "Sorry, I couldn't generate a response. Please try again.";

      const assistantMessage: Message = { role: "assistant", content: reply };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Server error. Please try again later." },
      ]);
    } finally {
      setIsTyping(false);
    }
  };


  return (
    <div className="flex h-screen bg-background text-white">
      {/* ✅ Sidebar */}
      <div className="w-72 bg-card border-r-2 border-border p-4 overflow-y-auto">
        <h2 className="text-xl mb-4 flex items-center gap-2 text-foreground">
          <Bot className="w-5 h-5 text-accent" /> ChatGym AI
        </h2>

        {/* AI Personalities */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">AI Personalities</h3>
          <div className="space-y-2">
            {aiPersonalities.map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  onClick={() => switchPersonality(p.id)}
                  className={`w-full text-left px-3 py-2 text-sm transition-colors duration-200 border-l-4 ${
                    personality === p.id
                      ? "bg-accent/10 border-accent"
                      : "bg-muted/20 border-border hover:border-accent"
                  }`}
                >
                  <div className="font-medium flex items-center gap-2">
                    <Icon className="w-4 h-4 text-accent" />
                    {p.name}
                  </div>
                  <div className="text-xs text-gray-400 ml-6">{p.style}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sessions */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-2">Saved Sessions</h3>
          <div className="space-y-2">
            {sessions.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setActiveSession(s.id);
                  setMessages(s.messages);
                }}
                className="w-full text-left px-3 py-2 text-sm bg-muted/20 hover:bg-muted/40 transition-colors duration-200"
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
        <div className="p-4 border-b-2 border-border flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xl text-foreground">
              {aiPersonalities.find((p) => p.id === personality)?.name}
            </h2>
            <div className="flex items-center gap-2">
              <button
                onClick={newChat}
                className="flex items-center gap-1 px-3 py-1 bg-muted text-sm hover:bg-muted/70 transition-colors duration-200"
              >
                <Sparkles className="w-4 h-4" /> New Chat
              </button>
              <button
                onClick={saveSession}
                className="flex items-center gap-1 px-3 py-1 bg-accent text-primary-foreground text-sm hover:bg-accent-glow transition-colors duration-200"
              >
                <Save className="w-4 h-4" /> Save Session
              </button>
            </div>
          </div>
          {/* Personality switcher — sliding pill (layoutId) */}
          <PillTabs
            tabs={aiPersonalities.map((p) => ({
              id: p.id,
              label: p.name,
              icon: <p.icon className="w-3.5 h-3.5" />,
            }))}
            value={personality}
            onChange={switchPersonality}
            className="self-start flex-wrap"
          />
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.05, 0.3), ease: [0.23, 1, 0.32, 1] }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`px-4 py-2 max-w-xs ${
                  msg.role === "user"
                    ? "bg-accent text-primary-foreground"
                    : "bg-card border border-border text-gray-100"
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <div className="flex items-center justify-start text-muted-foreground text-sm">
              <span className="flex items-center gap-1 mr-2">
                {[0, 1, 2].map((dot) => (
                  <motion.span
                    key={dot}
                    className="w-1.5 h-1.5 rounded-full bg-accent"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: dot * 0.15, ease: "easeInOut" }}
                  />
                ))}
              </span>
              Typing…
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t-2 border-border">
          {/* Daily-fire motivation line above the composer */}
          <div className="flex items-center gap-2 mb-3 text-sm text-muted-foreground">
            <Flame className="w-4 h-4 text-primary" />
            <span className="uppercase tracking-wider font-semibold text-xs">Daily Fire:</span>
            <Typewriter
              phrases={[
                "One rep at a time.",
                "Rest is training too.",
                "Hydrate. Then dominate.",
                "Progress over perfection.",
              ]}
              typingSpeed={40}
              deletingSpeed={18}
              pauseTime={2600}
            />
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type your message..."
              className="flex-1 bg-card border border-border px-4 py-2 text-sm focus:outline-none focus:border-accent transition-colors duration-200"
            />
            <button
              onClick={sendMessage}
              className="bg-accent hover:bg-accent-glow text-primary-foreground px-4 py-2 transition-colors duration-200"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
