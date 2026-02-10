import { useState, useRef, useEffect } from "react";
import { Send, Loader, Sparkles, User, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface BuilderCopilotProps {
  onCommand: (command: string) => void;
}

export default function BuilderCopilot({ onCommand }: BuilderCopilotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        'Hello! I\'m your AI Copilot. I can help you design and build your app. Try asking me things like "Add a button", "Change the background to blue", or "Create a login form".',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Analyze command and trigger action
    const command = input.toLowerCase();
    onCommand(command);

    // Simulate AI response
    setTimeout(() => {
      let response =
        "I've processed your request. Is there anything else I can help with?";

      if (command.includes("button")) {
        response =
          "I've added a button to your design. You can customize its text and style in the Properties panel.";
      } else if (command.includes("text") || command.includes("heading")) {
        response = "I've added a text element for you.";
      } else if (command.includes("color") || command.includes("background")) {
        response = "I've updated the styles as you requested.";
      } else if (command.includes("input") || command.includes("form")) {
        response = "I've added input fields to help build your form.";
      } else if (command.includes("card")) {
        response = "I've added a card container for your content.";
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-background border-l border-border overflow-hidden">
      <div className="p-4 border-b border-border flex items-center gap-2 bg-muted/30">
        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
        </div>
        <h3 className="font-semibold text-sm">AI Copilot</h3>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-muted-foreground/20"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex flex-col gap-1.5 max-w-[85%]",
              message.role === "user" ? "ml-auto items-end" : "items-start",
            )}
          >
            <div className="flex items-center gap-1.5 px-1">
              {message.role === "assistant" ? (
                <>
                  <Bot className="w-3 h-3 text-primary" />
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                    Copilot
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                    You
                  </span>
                  <User className="w-3 h-3 text-muted-foreground" />
                </>
              )}
            </div>
            <div
              className={cn(
                "px-3 py-2.5 rounded-2xl text-sm shadow-sm leading-relaxed",
                message.role === "user"
                  ? "bg-primary text-primary-foreground rounded-tr-none"
                  : "bg-muted text-foreground rounded-tl-none border border-border/50",
              )}
            >
              {message.content}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex flex-col items-start gap-1.5 max-w-[85%]">
            <div className="flex items-center gap-1.5 px-1">
              <Bot className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                Copilot
              </span>
            </div>
            <div className="bg-muted text-foreground px-4 py-3 rounded-2xl rounded-tl-none border border-border/50 flex items-center gap-3">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border bg-muted/10">
        <div className="relative flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            placeholder="Ask Copilot..."
            className="pr-10 h-10 rounded-xl bg-background border-border/50 shadow-inner text-sm focus-visible:ring-primary/20"
            disabled={isLoading}
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="absolute right-1 w-8 h-8 rounded-lg shadow-none"
          >
            <Send className="w-3.5 h-3.5" />
          </Button>
        </div>
        <p className="mt-2 text-[10px] text-center text-muted-foreground/60">
          AI can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}
