"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface PostCardProps {
  username: string
  userAvatar: string
  imageUrl: string
  caption: string
  hashtags: string[]
  likes: number
  isLiked?: boolean
  location?: string
}

export function PostCard({ username, userAvatar, imageUrl, caption, hashtags, likes, isLiked: initialIsLiked, location }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(initialIsLiked)
  const [likeCount, setLikeCount] = useState(likes)
  const [isSaved, setIsSaved] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1)
  }

  return (
    <article className="bg-card border rounded-xl overflow-hidden mb-6 shadow-sm">
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-3">
          <Avatar className="w-8 h-8 ring-2 ring-primary/10">
            <AvatarImage src={userAvatar} alt={username} />
            <AvatarFallback>{username[0]}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">{username}</span>
            {location && <span className="text-[10px] text-muted-foreground">{location}</span>}
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>

      <div className="relative aspect-square w-full bg-muted">
        <Image 
          src={imageUrl} 
          alt="Post content" 
          fill 
          className="object-cover" 
          sizes="(max-width: 768px) 100vw, 600px"
        />
      </div>

      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-4">
            <button onClick={handleLike} className="hover:scale-110 transition-transform">
              <Heart className={cn("w-6 h-6", isLiked ? "fill-destructive text-destructive" : "text-foreground")} />
            </button>
            <MessageCircle className="w-6 h-6 text-foreground" />
            <Send className="w-6 h-6 text-foreground" />
          </div>
          <button onClick={() => setIsSaved(!isSaved)}>
            <Bookmark className={cn("w-6 h-6", isSaved ? "fill-foreground" : "text-foreground")} />
          </button>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-bold">{likeCount.toLocaleString()} likes</p>
          <p className="text-sm">
            <span className="font-bold mr-2">{username}</span>
            {caption}
          </p>
          <div className="flex flex-wrap gap-1 mt-1">
            {hashtags.map((tag) => (
              <span key={tag} className="text-primary text-xs font-medium hover:underline cursor-pointer">
                #{tag}
              </span>
            ))}
          </div>
          <button className="text-xs text-muted-foreground pt-1">View all 12 comments</button>
        </div>
      </div>
    </article>
  )
}