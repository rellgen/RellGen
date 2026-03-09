
"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart, MessageCircle, Send, MoreVertical, Music, Share2, Bookmark } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ReelItemProps {
  id: string
  videoUrl?: string
  thumbnailUrl: string
  username: string
  userAvatar: string
  caption: string
  musicName: string
  likes: string
  comments: string
}

export function ReelItem({ thumbnailUrl, username, userAvatar, caption, musicName, likes, comments }: ReelItemProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isFollowing, setIsFollowing] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  return (
    <div className="reel-item relative w-full bg-black overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <Image 
          src={thumbnailUrl} 
          alt="Reel content" 
          fill 
          className="object-cover opacity-90"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/70"></div>
      </div>

      <div className="absolute right-4 bottom-24 z-10 flex flex-col items-center space-y-5">
        <div className="flex flex-col items-center">
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20"
            onClick={() => setIsLiked(!isLiked)}
          >
            <Heart className={cn("w-6 h-6", isLiked ? "fill-destructive text-destructive" : "")} />
          </Button>
          <span className="text-white text-[11px] font-semibold mt-1 shadow-sm">{likes}</span>
        </div>

        <div className="flex flex-col items-center">
          <Button variant="ghost" size="icon" className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20">
            <MessageCircle className="w-6 h-6" />
          </Button>
          <span className="text-white text-[11px] font-semibold mt-1 shadow-sm">{comments}</span>
        </div>

        <div className="flex flex-col items-center">
          <Button variant="ghost" size="icon" className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20">
            <Share2 className="w-6 h-6" />
          </Button>
        </div>

        <div className="flex flex-col items-center">
          <Button 
            variant="ghost" 
            size="icon" 
            className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20"
            onClick={() => setIsSaved(!isSaved)}
          >
            <Bookmark className={cn("w-6 h-6", isSaved ? "fill-white" : "")} />
          </Button>
        </div>

        <Button variant="ghost" size="icon" className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20">
          <MoreVertical className="w-5 h-5" />
        </Button>

        <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden animate-[spin_4s_linear_infinite]">
           <Avatar className="w-full h-full">
            <AvatarImage src={userAvatar} />
            <AvatarFallback>M</AvatarFallback>
           </Avatar>
        </div>
      </div>

      <div className="absolute left-4 bottom-20 right-20 z-10 text-white space-y-4">
        <div className="flex items-center space-x-3">
          <Avatar className="w-10 h-10 ring-2 ring-white/50">
            <AvatarImage src={userAvatar} />
            <AvatarFallback>{username[0]}</AvatarFallback>
          </Avatar>
          <span className="font-bold text-sm tracking-tight">{username}</span>
          <Button 
            variant="outline" 
            size="sm" 
            className={cn(
              "h-7 text-xs px-3 bg-transparent border-white/50 text-white hover:bg-white hover:text-black transition-all font-semibold",
              isFollowing && "bg-white text-black border-white"
            )}
            onClick={() => setIsFollowing(!isFollowing)}
          >
            {isFollowing ? "Following" : "Follow"}
          </Button>
        </div>
        
        <p className="text-sm line-clamp-2 leading-relaxed drop-shadow-lg font-medium opacity-90">
          {caption}
        </p>
        
        <div className="flex items-center space-x-2 text-xs font-semibold bg-black/20 backdrop-blur-sm rounded-full px-3 py-1.5 w-fit">
          <Music className="w-3 h-3" />
          <div className="overflow-hidden whitespace-nowrap">
            <p className="animate-marquee">{musicName}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
