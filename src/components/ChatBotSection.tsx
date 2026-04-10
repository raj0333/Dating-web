import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Send, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "bot",
    content: "Hi! I'm your AKKANO AI relationship advisor. Ask me anything about your compatibility, communication patterns, or growth areas. 💜",
    timestamp: new Date(),
  },
];

const botResponses: Record<string, string> = {
  communication: "Based on common patterns, communication is often the #1 area couples can improve. Try the 'Active Listening' technique: when your partner speaks, repeat back what you heard before responding. This builds understanding and reduces conflict.",
  conflict: "Conflict zones don't mean your relationship is doomed! They're growth opportunities. The key is moving from 'you vs. me' to 'us vs. the problem.' Would you like specific strategies for your top conflict areas?",
  compatibility: "Compatibility isn't about being identical — it's about how well your differences complement each other. Your complementarities are your superpowers as a couple! Focus on leveraging them rather than eliminating differences.",
  score: "Your relationship score of 78/100 is strong! It means you have a solid foundation with room for growth. Focus on your top 3 growth areas to push above 85+. Want me to break down your scores by category?",
  default: "That's a great question! Every relationship is unique. Based on research, I'd recommend focusing on emotional connection, open communication, and shared goals. Would you like me to dive deeper into any of these areas?",
};

const suggestedQuestions = [
  "How can we improve communication?",
  "What does our compatibility score mean?",
  "How to handle conflict zones?",
  "Tips for emotional connection",
];

const ChatBotSection = () => {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();
    if (lower.includes("communicat")) return botResponses.communication;
    if (lower.includes("conflict") || lower.includes("fight") || lower.includes("argue")) return botResponses.conflict;
    if (lower.includes("compat") || lower.includes("match")) return botResponses.compatibility;
    if (lower.includes("score") || lower.includes("rating") || lower.includes("78")) return botResponses.score;
    return botResponses.default;
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "bot",
        content: getBotResponse(text),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <section id="chatbot" className="section-padding bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-accent mb-3">AI Advisor</p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-4">
            Chat with Your Relationship AI
          </h2>
          <p className="text-muted-foreground text-lg">
            Get instant, personalized relationship advice powered by AI.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Chat Header */}
            <div className="bg-accent/10 border-b border-border px-6 py-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                <Bot className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="font-semibold text-foreground">AKKANO AI Advisor</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" />
                  <span className="text-xs text-muted-foreground">Online</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-6 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "bot" && (
                    <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                      <Sparkles className="w-4 h-4 text-accent" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-accent text-accent-foreground rounded-br-md"
                        : "bg-muted text-foreground rounded-bl-md"
                    }`}
                  >
                    {msg.content}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-foreground" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-accent" />
                  </div>
                  <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-3">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Questions */}
            <div className="px-6 py-3 border-t border-border flex gap-2 overflow-x-auto">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full bg-primary/10 text-foreground hover:bg-primary/20 transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 py-4 border-t border-border flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Ask about your relationship..."
                className="flex-1 bg-muted rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-accent/30 transition-all placeholder:text-muted-foreground"
              />
              <Button
                variant="hero"
                size="icon"
                className="rounded-xl shrink-0 h-12 w-12"
                onClick={() => sendMessage(input)}
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatBotSection;