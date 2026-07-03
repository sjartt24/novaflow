import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, User, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  id: string;
  type: "user" | "bot";
  text: string;
};

const RESPONSES = [
  {
    keywords: ["price", "cost", "pay", "plan", "tier"],
    response: "We offer three plans: Starter ($49/mo) for solo founders, Pro ($149/mo) for growing teams, and Scale ($399/mo) for high volume. All plans include a 14-day free trial."
  },
  {
    keywords: ["feature", "do", "what", "how", "automate"],
    response: "NovaFlow AI can automate customer support emails, generate and send invoices, schedule appointments, and follow up with leads automatically based on your custom rules."
  },
  {
    keywords: ["integration", "connect", "tools", "app", "sync"],
    response: "We integrate seamlessly with tools you already use: Shopify, Stripe, Gmail, Outlook, Calendly, Salesforce, Hubspot, and over 1,000 others via Zapier."
  },
  {
    keywords: ["hello", "hi", "hey", "start"],
    response: "Hello there! I'm Nova, your AI assistant. I can answer questions about our pricing, features, or integrations. How can I help you today?"
  }
];

const FALLBACK_RESPONSE = "That's an interesting question. I'm a simple demo assistant right now, but I can tell you all about our pricing, features, and integrations! What would you like to know?";

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "initial", type: "bot", text: "Hi! I'm Nova. Have any questions about how NovaFlow can automate your business?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), type: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate thinking delay
    setTimeout(() => {
      let botText = FALLBACK_RESPONSE;
      const lowerInput = userMessage.text.toLowerCase();
      
      for (const rule of RESPONSES) {
        if (rule.keywords.some(kw => lowerInput.includes(kw))) {
          botText = rule.response;
          break;
        }
      }

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), type: "bot", text: botText }]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              size="lg"
              className="h-14 w-14 rounded-full shadow-2xl bg-primary hover:bg-primary/90 hover:scale-105 transition-transform"
              onClick={() => setIsOpen(true)}
              aria-label="Open chat"
            >
              <MessageSquare className="h-6 w-6 text-primary-foreground" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 w-[350px] sm:w-[400px] h-[500px] bg-card border border-border shadow-2xl rounded-2xl flex flex-col overflow-hidden"
          >
            <div className="bg-primary p-4 flex items-center justify-between text-primary-foreground">
              <div className="flex items-center gap-3">
                <div className="bg-primary-foreground/20 p-2 rounded-full">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm">Nova Assistant</h3>
                  <p className="text-xs text-primary-foreground/80">Online & ready</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-primary-foreground hover:bg-primary-foreground/20 rounded-full h-8 w-8"
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
            </div>

            <div 
              ref={scrollRef}
              className="flex-1 p-4 overflow-y-auto bg-muted/30 space-y-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex gap-2 max-w-[85%] ${msg.type === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${msg.type === "user" ? "bg-accent text-accent-foreground" : "bg-card border shadow-sm text-foreground"}`}>
                      {msg.type === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div
                      className={`p-3 rounded-2xl text-sm ${
                        msg.type === "user"
                          ? "bg-accent text-accent-foreground rounded-tr-sm"
                          : "bg-card border shadow-sm text-foreground rounded-tl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2 max-w-[85%] flex-row">
                    <div className="shrink-0 h-8 w-8 rounded-full flex items-center justify-center bg-card border shadow-sm text-foreground">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="p-4 rounded-2xl bg-card border shadow-sm rounded-tl-sm flex gap-1 items-center">
                      <motion.div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} />
                      <motion.div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} />
                      <motion.div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={handleSend} className="p-3 border-t bg-card flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about features, pricing..."
                className="flex-1 focus-visible:ring-primary"
              />
              <Button type="submit" size="icon" disabled={!input.trim() || isTyping} className="shrink-0 bg-primary hover:bg-primary/90">
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
