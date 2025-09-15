"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Calendar, Clock, MapPin, User, Users, Tag, Heart, Share2 } from "lucide-react"
import { toast } from "sonner"
import type { Event } from "@/types"

interface EventCardProps {
  event: Event
  index?: number
}

export function EventCard({ event, index = 0 }: EventCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const attendancePercentage = event.maxAttendees ? (event.currentAttendees / event.maxAttendees) * 100 : 0
  const isAlmostFull = attendancePercentage > 80

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault()
    toast.success("Added to your wishlist! ❤️")
  }

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault()
    if (navigator.share) {
      navigator.share({
        title: event.name,
        text: `Check out this amazing event: ${event.name}`,
        url: `/event/${event.id}`,
      })
    } else {
      navigator.clipboard.writeText(`${window.location.origin}/event/${event.id}`)
      toast.success("Event link copied to clipboard! 📋")
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg bg-white/90 backdrop-blur-sm h-full flex flex-col">
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={event.posterUrl || "/placeholder.svg"}
            alt={event.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

          {/* Top badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
              <Badge
                variant={event.type === "COLLEGE" ? "default" : "secondary"}
                className={`${
                  event.type === "COLLEGE"
                    ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0"
                    : "bg-gradient-to-r from-pink-500 to-pink-600 text-white border-0"
                } font-semibold`}
              >
                {event.type}
              </Badge>
            </motion.div>

            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}>
              <Badge
                variant={event.isPaid ? "destructive" : "outline"}
                className={`${
                  event.isPaid
                    ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0"
                    : "bg-gradient-to-r from-emerald-500 to-green-500 text-white border-0"
                } font-semibold`}
              >
                {event.isPaid ? `₹${event.price}` : "FREE"}
              </Badge>
            </motion.div>

            {isAlmostFull && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }}>
                <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white animate-pulse border-0 font-semibold">
                  Almost Full!
                </Badge>
              </motion.div>
            )}
          </div>

          {/* Action buttons */}
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <motion.button
              onClick={handleLike}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Heart className="w-4 h-4 text-white" />
            </motion.button>
            <motion.button
              onClick={handleShare}
              className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Share2 className="w-4 h-4 text-white" />
            </motion.button>
          </div>

          {/* Location badge */}
          <div className="absolute bottom-4 right-4">
            <Badge variant="outline" className="bg-white/90 text-slate-800 border-0 backdrop-blur-sm">
              <MapPin className="w-3 h-3 mr-1" />
              {event.location.city}
            </Badge>
          </div>

          {/* Bottom overlay info */}
          <div className="absolute bottom-4 left-4 right-20">
            <div className="flex items-center gap-4 text-white text-sm">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span className="font-medium">{formatDate(event.date)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span className="font-medium">{formatTime(event.time)}</span>
              </div>
            </div>
          </div>
        </div>

        <CardContent className="p-6 flex-grow">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-xl mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors duration-300">
                {event.name}
              </h3>

              <div className="flex items-center gap-2 text-sm text-slate-700 mb-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <div>
                  <span className="font-medium">{event.organizer.name}</span>
                  {event.organizer.college && <div className="text-xs text-slate-500">{event.organizer.college}</div>}
                </div>
              </div>

              <p className="text-sm text-slate-700 line-clamp-2 mb-4 leading-relaxed">{event.description}</p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1">
              {event.tags.slice(0, 3).map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="text-xs bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100 transition-colors"
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </Badge>
              ))}
              {event.tags.length > 3 && (
                <Badge variant="outline" className="text-xs bg-slate-50 text-slate-700 border-slate-200">
                  +{event.tags.length - 3}
                </Badge>
              )}
            </div>

            {/* Attendance Progress */}
            {event.maxAttendees && (
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-700 font-medium">Registered</span>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4 text-slate-500" />
                    <span className="font-semibold text-slate-800">
                      {event.currentAttendees} / {event.maxAttendees}
                    </span>
                  </div>
                </div>
                <Progress value={attendancePercentage} className="h-2 bg-slate-200" />
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0">
          <Button
            asChild
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <Link href={`/event/${event.id}`}>
              Register Now
              {event.isPaid && <span className="ml-2">• ₹{event.price}</span>}
              <motion.div
                className="ml-2"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              >
                →
              </motion.div>
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
