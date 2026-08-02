"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

const SAMPLE_MESSAGES = [
  {
    role: "assistant",
    text: "👋 Hi! I'm the BuildLink assistant. Looking for subcontractors or want to post a project?",
  },
];

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(SAMPLE_MESSAGES);
  const userClosedRef = useRef(false); 

  // Auto-open after 5s 
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!userClosedRef.current) {
        setOpen(true);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  function handleClose() {
    userClosedRef.current = true; 
    setOpen(false);
  }

  function handleToggle() {
    if (open) {
      handleClose();
    } else {
      setOpen(true);
    }
  }

  function handleSend() {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text: input.trim() }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Thanks! A real assistant will be connected here soon. 🚧",
        },
      ]);
    }, 600);
  }

  return (
    <>
      {/* Floating bubble */}
      <button
        onClick={handleToggle}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-lg ring-4 ring-primary/20 transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </button>

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex w-[22rem] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 bg-primary px-4 py-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-white/20">
              <Bot className="size-5 text-white" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">BuildLink Assistant</p>
              <p className="text-xs text-white/70">Ask me anything</p>
            </div>
            <button
              onClick={handleClose}
              className="ml-auto flex size-7 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Close chat"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex flex-col gap-3 overflow-y-auto p-4" style={{ maxHeight: "18rem" }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                  msg.role === "assistant"
                    ? "self-start rounded-tl-none bg-slate-100 text-slate-800"
                    : "self-end rounded-tr-none bg-primary text-white"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 border-t border-slate-100 px-3 py-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Type a message…"
              className="flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-base outline-none focus:border-primary focus:ring-1 focus:ring-primary/30"
            />
            <Button size="icon" onClick={handleSend} className="size-9 shrink-0 rounded-lg">
              <Send className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}