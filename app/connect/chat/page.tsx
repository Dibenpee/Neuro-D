"use client";
import ChatArea from "@/components/chat-area"
import HeaderComponent from "@/components/header-component"



const initialMessages = [
  {
    id: "1",
    content: "Welcome to our community forum! Feel free to ask any questions.",
    sender: {
      id: "admin",
      name: "Admin",
      avatar: "/placeholder.svg?height=40&width=40",
      isOnline: true,
    },
    timestamp: new Date(Date.now() - 3600000), 
    isCurrentUser: false,
  },
  {
    id: "2",
    content: "Thanks for having me! I'm excited to join this community.",
    sender: {
      id: "current-user",
      name: "You",
      avatar: "/placeholder.svg?height=40&width=40",
      isOnline: true,
    },
    timestamp: new Date(Date.now() - 1800000), 
    isCurrentUser: true,
  },
  {
    id: "3",
    content: "Has anyone tried the new feature that was just released?",
    sender: {
      id: "user1",
      name: "user1",
      avatar: "/placeholder.svg?height=40&width=40",
      isOnline: false,
    },
    timestamp: new Date(Date.now() - 900000), 
    isCurrentUser: false,
  },
]

export default function Chat() {
  return (
    <>
      <HeaderComponent />
      <main className="flex min-h-screen flex-col items-center pt-6 md:pt-12">
        <div className="w-full max-w-3xl">
          <h1 className="text-3xl font-bold mb-6 text-center">Community Forum</h1>
          <ChatArea
            initialMessages={initialMessages}
            currentUserId="current-user"
            onSendMessage={(content) => {
              console.log("Message sent:", content);
            }}
          />
        </div>
      </main>
    </>
  )
}
