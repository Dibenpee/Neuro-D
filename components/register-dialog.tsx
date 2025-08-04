"use client"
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
import { UserPlus } from "lucide-react"
import Link from "next/link"

export function RegisterDialog() {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false) // New state

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (name === "Dibyanshu Ojha" && password === "admin" && email === "admin@gmail.com" && confirmPassword === "admin" && agreeTerms) {
      setTimeout(() => {
        setOpen(false)
        setLoggedIn(true) // Hide login button after successful login
      }, 2000)    } else {
      alert("Invalid credentials")
    }
  }  

  return (
    <>
      {!loggedIn && ( // Hide Register button after submission
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="bg-[#FFFFFF] text-[#39A5AD] hover:bg-[#2E8691] hover:text-white">
              <UserPlus className="h-4 w-4 mr-2" />
              Register
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] border border-[#39A5AD]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle className="text-[#39A5AD]">Create an account</DialogTitle>
                <DialogDescription>Fill in your details to create a new account.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="register-email">Email</Label>
                  <Input
                    id="register-email"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="register-password">Password</Label>
                  <Input
                    id="register-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="confirm-password">Confirm Password</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="agree-terms"
                    checked={agreeTerms}
                    onCheckedChange={(checked) => setAgreeTerms(checked as boolean)}
                    required
                  />
                  <Label htmlFor="agree-terms" className="text-sm">
                    I agree to the Terms of Service and Privacy Policy
                  </Label>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" className="w-full bg-[#39A5AD] text-white hover:bg-[#2E8691]">
                  Register
                </Button>
              </DialogFooter>
              <div className="mt-4 text-center text-sm">
                Already have an account?{" "}
                <Button
                  variant="link"
                  className="h-auto p-0 text-[#39A5AD] hover:text-[#2E8691]"
                  type="button"
                  onClick={() => setOpen(false)}
                >
                  Login
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}