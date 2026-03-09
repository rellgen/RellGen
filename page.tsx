
"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { PostCard } from "@/components/feed/post-card"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { Bell, MessageCircle, Heart, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, limit } from "firebase/firestore"
import { RellGenLogo } from "@/components/brand/logo"

export default function Home() {
  const { user, firestore, isUserLoading } = useFirebase()
  const router = useRouter()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    if (!isUserLoading && !user) {
      router.push("/login")
    }
  }, [user, isUserLoading, router])

  const postsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "posts"), orderBy("createdAt", "desc"), limit(20));
  }, [firestore]);

  const { data: posts, isLoading: isPostsLoading } = useCollection(postsQuery);

  if (!isMounted || isUserLoading || !user) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  const staticPosts = [
    {
      id: "s1",
      username: "alex_vibe",
      userAvatar: "https://picsum.photos/seed/user1/200/200",
      imageUrl: "https://picsum.photos/seed/moment1/1080/1080",
      caption: "Living for these sunset views! 🌅✨",
      hashtags: ["vibes", "sunset", "travel"],
      likes: 1240,
      location: "Bali, Indonesia"
    }
  ]

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 h-14 bg-background/80 backdrop-blur-md border-b">
        <div className="flex items-center gap-2">
          <RellGenLogo className="w-8 h-8" />
          <div className="text-2xl font-bold tracking-tighter bg-gradient-to-br from-[#4F46E5] via-[#EC4899] to-[#EAB308] bg-clip-text text-transparent font-headline">
            RellGen
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon">
            <Heart className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon">
            <MessageCircle className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="w-6 h-6" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-background"></span>
          </Button>
        </div>
      </header>

      {/* Stories Bar */}
      <div className="flex space-x-4 p-4 overflow-x-auto no-scrollbar border-b bg-card">
        <div className="flex flex-col items-center space-y-1 shrink-0">
          <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-[#EAB308] via-[#EC4899] to-[#9333EA]">
            <div className="w-full h-full rounded-full border-2 border-background overflow-hidden relative">
              <Avatar className="w-full h-full">
                <AvatarImage src={user.photoURL || `https://picsum.photos/seed/${user.uid}/200/200`} />
                <AvatarFallback>{user.displayName?.[0] || "ME"}</AvatarFallback>
              </Avatar>
              <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-0.5 border-2 border-background">
                <span className="text-[10px] font-bold">+</span>
              </div>
            </div>
          </div>
          <span className="text-[10px] text-muted-foreground">Your Story</span>
        </div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center space-y-1 shrink-0">
            <div className="w-16 h-16 rounded-full p-0.5 bg-gradient-to-tr from-[#EAB308] via-[#EC4899] to-[#9333EA]">
              <div className="w-full h-full rounded-full border-2 border-background overflow-hidden">
                <Avatar className="w-full h-full">
                  <AvatarImage src={`https://picsum.photos/seed/s${i}/200/200`} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground">user_{i}</span>
          </div>
        ))}
      </div>

      {/* Feed */}
      <main className="max-w-xl mx-auto p-4">
        {isPostsLoading ? (
           <div className="flex justify-center py-10">
             <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
           </div>
        ) : (
          <div className="space-y-4">
            {posts?.map((post: any) => (
              <PostCard 
                key={post.id} 
                username={post.ownerUsername || post.username}
                userAvatar={post.ownerProfilePictureUrl || post.userAvatar}
                imageUrl={post.mediaUrls?.[0] || post.videoUrl || post.mediaUrl}
                caption={post.caption}
                hashtags={post.hashtags || []}
                likes={post.likeCount || 0}
              />
            ))}
            {(!posts || posts.length === 0) && staticPosts.map((post) => (
              <PostCard key={post.id} {...post} />
            ))}
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  )
}
