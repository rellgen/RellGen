
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, Clapperboard, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { CreateDialog } from "@/components/create/create-dialog"

export function BottomNav() {
  const pathname = usePathname()

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/search", icon: Search, label: "Explore" },
    { type: "button", component: <CreateDialog key="create" /> },
    { href: "/reels", icon: Clapperboard, label: "Reels" },
    { href: "/profile", icon: User, label: "Profile" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-background/80 backdrop-blur-lg border-t h-16 px-4 pb-safe">
      {navItems.map((item, index) => {
        if ('type' in item) return item.component;

        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center space-y-1 w-full",
              isActive ? "text-accent" : "text-muted-foreground"
            )}
          >
            <Icon className={cn("w-6 h-6", isActive && "fill-current")} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
