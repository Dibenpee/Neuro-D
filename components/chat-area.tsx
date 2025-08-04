"use client";

import type React from "react";
import { useState, useRef, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send } from "lucide-react";

// Types for our chat messages
type Message = {
  id: string;
  content: string;
  sender: {
    id: string;
    name: string;
    avatar: string;
    isOnline: boolean;
  };
  timestamp: Date;
  isCurrentUser: boolean;
};

// Props for our ChatArea component
interface ChatAreaProps {
  initialMessages?: Message[];
  currentUserId?: string;
  onSendMessage?: (content: string) => void;
}

export default function ChatArea({
  initialMessages = [],
  currentUserId = "current-user",
  onSendMessage,
}: ChatAreaProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = useState("");
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current;
      scrollContainer.scrollTop = scrollContainer.scrollHeight;
    }
  }, [messages]);

  // Function to generate a random bot response
  const getRandomBotReply = () => {
    const botReplies = [
      "A child with ADHD often shows some of the following: Difficulties with attention: trouble paying attention inattention to details and makes careless mistakes easily distracted losing things such as school supplies forgetting to turn in homework trouble finishing class work and homework trouble listening trouble following multiple adult commands difficulty playing quietly.",
    ];
    return botReplies[Math.floor(Math.random() * botReplies.length)];
  };

  // Handle sending a new message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newMessage.trim()) return;

    // Create a new message object
    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: {
        id: currentUserId,
        name: "You",
        avatar: "/placeholder.svg?height=40&width=40",
        isOnline: true,
      },
      timestamp: new Date(),
      isCurrentUser: true,
    };

    setMessages((prevMessages) => [...prevMessages, message]);

    
    if (onSendMessage) {
      onSendMessage(newMessage);
    }

    setNewMessage("");

    setTimeout(() => {
      const botReply: Message = {
        id: (Date.now() + 1).toString(),
        content: getRandomBotReply(),
        sender: {
          id: "bot",
          name: "Maitry Baj",
          avatar: "/placeholder.svg?height=40&width=40",
          isOnline: true,
        },
        timestamp: new Date(),
        isCurrentUser: false,
      };

      setMessages((prevMessages) => [...prevMessages, botReply]);
    }, 2000);
  };

  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    }).format(date);
  };

  return (
    <Card className="flex flex-col h-[600px] w-full max-w-3xl mx-auto">
      {/* Chat header */}
      <div className="p-4 border-b">
        <h2 className="text-xl font-semibold">Community Chat</h2>
        <p className="text-sm text-muted-foreground">{messages.length} messages</p>
      </div>

      {/* Messages area */}
      <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start gap-2 ${message.isCurrentUser ? "flex-row-reverse" : "flex-row"}`}
            >
              <div className="relative">
                <Avatar>
                  <AvatarImage src={message.sender.avatar} alt={message.sender.name} />
                  <AvatarFallback>{message.sender.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                {message.sender.isOnline && (
                  <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
                )}
              </div>

              <div className={`max-w-[75%] ${message.isCurrentUser ? "items-end" : "items-start"}`}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{message.sender.name}</span>
                  <span className="text-xs text-muted-foreground">{formatTimestamp(message.timestamp)}</span>
                </div>

                <div
                  className={`p-3 rounded-lg ${
                    message.isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            </div>
          ))}

          {messages.length === 0 && (
            <div className="flex items-center justify-center h-32">
              <p className="text-muted-foreground">No messages yet. Start the conversation!</p>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Message input form */}
      <div className="p-4 border-t">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1"
          />
          <Button type="submit" size="icon">
            <Send className="h-4 w-4" />
            <span className="sr-only">Send message</span>
          </Button>
        </form>
      </div>
    </Card>
  );
}
