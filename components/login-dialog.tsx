"use client"
import Link from "next/link"
import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { LogIn } from "lucide-react"

export function LoginDialog() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false) // New state
  
  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault()
  //   console.log({ email, password, rememberMe })
  //   setOpen(false)
  // }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (email === "admin@gmail.com" && password === "admin") {
      setTimeout(() => {
        setOpen(false)
        setLoggedIn(true) // Hide login button after successful login
      }, 2000)    } else {
      alert("Invalid credentials")
    }
  }  

  return (
    <>
      {!loggedIn && ( // Hide login button when logged in
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              className="border-[#39A5AD] text-[#39A5AD] hover:bg-[#318B92] hover:text-white focus:ring-0 focus:outline-none transition"
              size="sm"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Login
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle className="text-[#39A5AD]">Login to your account</DialogTitle>
                <DialogDescription>Enter your email and password to access your account.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="border-[#39A5AD] focus:ring-[#39A5AD] focus:outline-none"
                  />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Button variant="link" className="h-auto p-0 text-sm text-[#39A5AD]" type="button">
                      Forgot password?
                    </Button>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="border-[#39A5AD] focus:ring-[#39A5AD] focus:outline-none"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember-me"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                    className="text-[#39A5AD] border-[#39A5AD] focus:ring-[#39A5AD]"
                  />
                  <Label htmlFor="remember-me" className="text-sm">
                    Remember me
                  </Label>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full bg-[#39A5AD] text-white hover:bg-[#318B92] focus:ring-0 focus:outline-none">
                  Login
                </Button>
              </DialogFooter>
              <div className="mt-4 text-center text-sm">
                Don&apos;t have an account?{" "}
                <Button
                  variant="link"
                  className="h-auto p-0 text-[#39A5AD]"
                  type="button"
                  onClick={() => setOpen(false)}
                >
                  Register
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}