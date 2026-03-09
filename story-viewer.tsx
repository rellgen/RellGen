"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { X, MoreHorizontal, Send } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface Story {
  id: string
  userId: string
  username: string
  userAvatar: string
  mediaUrl: string
  mediaType: "image" | "video"
  createdAt: string
}

interface StoryViewerProps {
  stories: Story[]
  initialIndex: number
  onClose: () => void
}

export function StoryViewer({ stories, initialIndex, onClose }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [progress, setProgress] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  
  const currentStory = stories[currentIndex]
  const STORY_DURATION = currentStory?.mediaType === 'video' ? 10000 : 5000 // 10s for video, 5s for image

  useEffect(() => {
    setProgress(0)
    startTimer()
    return () => stopTimer()
  }, [currentIndex])

  const startTimer = () => {
    stopTimer()
    const startTime = Date.now()
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime
      const newProgress = (elapsed / STORY_DURATION) * 100
      
      if (newProgress >= 100) {
        handleNext()
      } else {
        setProgress(newProgress)
      }
    }, 50)
  }

  const stopTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current)
  }

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(prev => prev + 1)
    } else {
      onClose()
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
      <div className="relative w-full h-full max-w-lg aspect-[9/16] bg-neutral-900">
        {/* Progress Bars */}
        <div className="absolute top-4 left-2 right-2 z-20 flex space-x-1">
          {stories.map((_, i) => (
            <Progress 
              key={i} 
              value={i === currentIndex ? progress : i < currentIndex ? 100 : 0} 
              className="h-1 bg-white/30"
            />
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-8 left-4 right-4 z-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Avatar className="w-8 h-8 ring-1 ring-white">
              <AvatarImage src={currentStory.userAvatar} />
              <AvatarFallback>{currentStory.username[0]}</AvatarFallback>
            </Avatar>
            <span className="text-white text-sm font-bold shadow-sm">{currentStory.username}</span>
            <span className="text-white/60 text-xs">2h</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="text-white">
              <MoreHorizontal className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white" onClick={onClose}>
              <X className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Media */}
        <div className="relative w-full h-full">
          {currentStory.mediaType === 'video' ? (
            <video 
              src={currentStory.mediaUrl} 
              className="w-full h-full object-cover" 
              autoPlay 
              muted 
              playsInline
              onEnded={handleNext}
            />
          ) : (
            <Image 
              src={currentStory.mediaUrl} 
              alt="Story" 
              fill 
              className="object-cover"
              priority
            />
          )}
          {/* Navigation Tap Zones */}
          <div className="absolute inset-y-0 left-0 w-1/3 z-10" onClick={handlePrev} />
          <div className="absolute inset-y-0 right-0 w-1/3 z-10" onClick={handleNext} />
        </div>

        {/* Footer / Reply */}
        <div className="absolute bottom-6 left-4 right-4 z-20 flex items-center space-x-4">
          <div className="flex-1 relative">
            <Input 
              placeholder={`Reply to ${currentStory.username}...`} 
              className="bg-transparent border-white/30 text-white placeholder:text-white/60 rounded-full h-11 pr-10"
            />
            <Button variant="ghost" size="icon" className="absolute right-1 top-1 text-white">
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <Button variant="ghost" size="icon" className="text-white">
             <HeartIcon className="w-7 h-7" />
          </Button>
        </div>
      </div>
    </div>
  )
}

function HeartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  )
}
