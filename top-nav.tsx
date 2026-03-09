"use client"

import { Bell, Heart, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RellGenLogo } from "@/components/brand/logo"

export function TopNav() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 h-14 bg-background/80 backdrop-blur-md border-b">
      <div className="flex items-center gap-2">
        <RellGenLogo className="w-7 h-7" />
        <div className="text-2xl font-bold tracking-tighter text-primary font-headline">
          RellGen
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <Button variant="ghost" size="icon" className="text-foreground">
          <Heart className="w-6 h-6" />
        </Button>
        <Button variant="ghost" size="icon" className="text-foreground">
          <MessageCircle className="w-6 h-6" />
        </Button>
        <Button variant="ghost" size="icon" className="text-foreground relative">
          <Bell className="w-6 h-6" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-background"></span>
        </Button>
      </div>
    </header>
  )
}
