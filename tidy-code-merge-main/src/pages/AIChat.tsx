import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, User, Bot } from "lucide-react";

interface Message { id: string; role: "user" | "assistant"; content: string; }

const suggestions = [
  "How do I prepare for a frontend interview?",
  "What skills should I learn for AI/ML roles?",
  "Review my resume for a senior developer role",
  "Help me write a cover letter",
];

const AIChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "assistant", content: "Hi! I'm your AI Career Coach. 🚀 I can help you with interview prep, resume tips, career planning, and more. What would you like to work on today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const sendMessage = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", content: messageText };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(), role: "assistant",
        content: "Great question! Here are my thoughts:\n\n**Key Points:**\n- Focus on building a strong portfolio with real projects\n- Practice common interview patterns and system design\n- Network actively through professional communities\n- Keep your resume updated and ATS-optimized\n\nWould you like me to dive deeper into any of these areas?"
      }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="container py-8 flex flex-col" style={{ height: "calc(100vh - 4rem)" }}>
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold flex items-center gap-3">
          <MessageSquare className="h-8 w-8 text-primary" /> AI Career Coach
        </h1>
        <p className="mt-1 text-muted-foreground">Get personalized career guidance powered by AI.</p>
      </div>
      <div className="flex-1 rounded-2xl border border-border bg-card shadow-card flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
              {msg.role === "assistant" && <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gradient-primary"><Bot className="h-4 w-4 text-primary-foreground" /></div>}
              <div className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${msg.role === "user" ? "gradient-primary text-primary-foreground rounded-br-sm" : "bg-secondary text-foreground rounded-bl-sm"}`}>
                {msg.content.split("\n").map((line, i) => (
                  <p key={i} className={i > 0 ? "mt-2" : ""}>{line.split("**").map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}</p>
                ))}
              </div>
              {msg.role === "user" && <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary"><User className="h-4 w-4 text-muted-foreground" /></div>}
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg gradient-primary"><Bot className="h-4 w-4 text-primary-foreground" /></div>
              <div className="rounded-2xl rounded-bl-sm bg-secondary px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        {messages.length <= 1 && (
          <div className="px-6 pb-4">
            <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1"><Sparkles className="h-3 w-3" /> Suggested questions</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map(s => (
                <button key={s} onClick={() => sendMessage(s)} className="rounded-lg border border-border bg-background px-3 py-2 text-xs text-muted-foreground hover:border-primary/30 hover:text-foreground transition-all">{s}</button>
              ))}
            </div>
          </div>
        )}
        <div className="border-t border-border p-4">
          <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="flex gap-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask me anything about your career..."
              className="flex-1 rounded-lg border border-border bg-secondary px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" />
            <button type="submit" disabled={!input.trim() || isTyping} className="gradient-primary rounded-lg px-4 py-2.5 text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50">
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
