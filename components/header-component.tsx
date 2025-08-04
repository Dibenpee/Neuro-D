"use client";
import Link from "next/link";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { LoginDialog } from "@/components/login-dialog";
import { RegisterDialog } from "@/components/register-dialog";
import { usePathname } from "next/navigation"

export default function headerComponent() {
  const pathname = usePathname() 

  return (
    <div className="container flex h-16 items-center justify-between py-4 bg-[#39A5AD] max-w-none px-4">
      <div className="flex items-center gap-2">
        <Link href="/" className="font-bold text-2xl text-white">
          Neuro-D
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-6">
        <Link href="/Awareness" className="text-sm font-medium text-white transition-colors hover:text-black">
          Awareness
        </Link>
        <Link href="/games" className="text-sm font-medium text-white transition-colors hover:text-black">
          Games
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-white transition-colors hover:text-black">
            Connect <ChevronDown className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href="/connect/chat" className="text-[#39A5AD] hover:text-black">Chat</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <Link href="/resources" className="text-sm font-medium text-white transition-colors hover:text-black">
          Resources
        </Link>
        {pathname === "/" && (
          <div className="flex items-center gap-2 ml-4">
            <LoginDialog />
            <RegisterDialog />
          </div>
        )}
      </nav>
    </div>
  );
}
