"use client"

import { useState, useEffect, useMemo } from "react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { HeroSection } from "@/components/hero-section"
import { WhyJoinUsSection } from "@/components/why-joinus-section"
import { MasonryLayout } from "@/components/masonry-layout"
import { DatePicker } from "@/components/date-picker"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { useEventsQuery } from "@/hooks/useEventsQuery"
import { Search, Filter, X, Calendar } from "lucide-react"
import type { Event } from "@/types"

export default function HomePage() {
  const { data: events, isLoading, error } = useEventsQuery()
  const [searchQuery, setSearchQuery] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [paidFilter, setPaidFilter] = useState<string>("all")
  const [locationFilter, setLocationFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<Date | undefined>()

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchQuery])

  const filteredEvents = useMemo(() => {
    if (!events || !Array.isArray(events)) return []

    return events.filter((event: Event) => {
      // Safely handle search matching
      const searchTerm = debouncedSearch.toLowerCase()
      const matchesSearch =
        !searchTerm ||
        (event.name && event.name.toLowerCase().includes(searchTerm)) ||
        (event.description && event.description.toLowerCase().includes(searchTerm)) ||
        (event.tags &&
          Array.isArray(event.tags) &&
          event.tags.some((tag) => tag && tag.toLowerCase().includes(searchTerm))) ||
        (event.organizer && event.organizer.name && event.organizer.name.toLowerCase().includes(searchTerm))

      const matchesType = typeFilter === "all" || event.type === typeFilter
      const matchesPaid =
        paidFilter === "all" || (paidFilter === "free" && !event.isPaid) || (paidFilter === "paid" && event.isPaid)

      const matchesLocation = locationFilter === "all" || (event.location && event.location.city === locationFilter)

      const matchesDate =
        !dateFilter || (event.date && new Date(event.date).toDateString() === dateFilter.toDateString())

      return matchesSearch && matchesType && matchesPaid && matchesLocation && matchesDate
    })
  }, [events, debouncedSearch, typeFilter, paidFilter, locationFilter, dateFilter])

  const cities = useMemo(() => {
    if (!events || !Array.isArray(events)) return []
    return Array.from(new Set(events.map((event) => event.location?.city).filter(Boolean)))
  }, [events])

  const clearAllFilters = () => {
    setTypeFilter("all")
    setPaidFilter("all")
    setLocationFilter("all")
    setDateFilter(undefined)
    setSearchQuery("")
  }

  const hasActiveFilters =
    typeFilter !== "all" || paidFilter !== "all" || locationFilter !== "all" || dateFilter || searchQuery

  if (error) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-destructive">Failed to load events. Please try again.</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Events Section */}
      <section id="events" className="py-12 lg:py-20">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <motion.div
            className="text-center mb-8 lg:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Discover{" "}
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                Amazing Events
              </span>
            </h2>
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto">
              Find the perfect events that match your interests and schedule
            </p>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            className="mb-8 space-y-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search events, tags, or organizers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 lg:h-14 text-base lg:text-lg border-2 focus:border-primary"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  onClick={() => setSearchQuery("")}
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 justify-center">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-[180px] h-12">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Event Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="COLLEGE">College Events</SelectItem>
                  <SelectItem value="PRIVATE">Private Events</SelectItem>
                </SelectContent>
              </Select>

              <Select value={paidFilter} onValueChange={setPaidFilter}>
                <SelectTrigger className="w-full sm:w-[180px] h-12">
                  <SelectValue placeholder="Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Events</SelectItem>
                  <SelectItem value="free">Free Events</SelectItem>
                  <SelectItem value="paid">Paid Events</SelectItem>
                </SelectContent>
              </Select>

              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-full sm:w-[180px] h-12">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <div className="w-full sm:w-auto">
                <DatePicker date={dateFilter} onDateChange={setDateFilter} placeholder="Select date" />
              </div>

              {hasActiveFilters && (
                <Button
                  variant="outline"
                  onClick={clearAllFilters}
                  className="h-12 border-2 hover:bg-destructive hover:text-white hover:border-destructive bg-transparent"
                >
                  <X className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              )}
            </div>

            {/* Active Filters */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 justify-center">
                {typeFilter !== "all" && (
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Type: {typeFilter}
                  </Badge>
                )}
                {paidFilter !== "all" && (
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {paidFilter === "free" ? "Free Events" : "Paid Events"}
                  </Badge>
                )}
                {locationFilter !== "all" && (
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Location: {locationFilter}
                  </Badge>
                )}
                {dateFilter && (
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    <Calendar className="w-3 h-3 mr-1" />
                    {dateFilter.toLocaleDateString()}
                  </Badge>
                )}
                {searchQuery && (
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    Search: "{searchQuery}"
                  </Badge>
                )}
              </div>
            )}
          </motion.div>

          {/* Events Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-video w-full rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-12 w-full" />
                </div>
              ))}
            </div>
          ) : filteredEvents && filteredEvents.length > 0 ? (
            <MasonryLayout events={filteredEvents} />
          ) : (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="max-w-md mx-auto">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                  <Search className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">No events found</h3>
                <p className="text-muted-foreground mb-6">
                  No events match your current search criteria. Try adjusting your filters or search terms.
                </p>
                {hasActiveFilters && (
                  <Button onClick={clearAllFilters} variant="outline">
                    Clear All Filters
                  </Button>
                )}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Why JoinUs Section */}
      <WhyJoinUsSection />

      <Footer />
    </div>
  )
}
