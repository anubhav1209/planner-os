'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    Check, Star, IndianRupee, Calendar, Users, MapPin,
    ArrowLeft, Download, Send, Building2, UtensilsCrossed,
    Camera, Sparkles, Music, Brush, Car, Phone, Mail
} from 'lucide-react'
import Link from 'next/link'
import { eventRepository } from '@/lib/repositories/event-repository'
import type { Event } from '@/types/domain'

// Mock proposal data - Single Custom Quote
const MOCK_PROPOSAL = {
    id: 'proposal_1',
    name: 'Custom Proposal',
    status: 'sent',
    createdAt: '2024-12-28',
    validUntil: '2025-01-10',
    plannerNotes: 'We have carefully curated this proposal based on your requirements. Each vendor has been personally vetted and matches your style preferences.',
    categories: [
        {
            id: 'venue',
            name: 'Venue',
            icon: 'Building2',
            vendor: {
                name: 'Royal Heritage Palace',
                description: '500 guest capacity, Heritage property with gardens',
                price: 800000,
                rating: 4.9,
                image: '/venues/palace.jpg'
            },
            included: ['Setup & Cleanup', 'Parking for 100 cars', 'Bridal Suite', 'Generator Backup']
        },
        {
            id: 'catering',
            name: 'Catering',
            icon: 'UtensilsCrossed',
            vendor: {
                name: 'Spice Symphony Caterers',
                description: 'Premium buffet with live counters',
                price: 297500, // 850 × 350 guests
                rating: 4.9,
                image: '/caterers/spice.jpg'
            },
            included: ['350 guests × ₹850/plate', 'Welcome drinks', 'Live chaat counter', 'Dessert station', 'Jain options available']
        },
        {
            id: 'decor',
            name: 'Decor & Flowers',
            icon: 'Sparkles',
            vendor: {
                name: 'Bloom & Beyond',
                description: 'Traditional floral with modern touches',
                price: 150000,
                rating: 4.8,
                image: '/decor/bloom.jpg'
            },
            included: ['Stage decoration', 'Entrance arch', 'Table centerpieces', 'Floral Jhula for photos', 'Fairy lights']
        },
        {
            id: 'photography',
            name: 'Photography & Video',
            icon: 'Camera',
            vendor: {
                name: 'Capture Studios',
                description: 'Candid + Traditional photography & cinematography',
                price: 150000,
                rating: 4.9,
                image: '/photography/capture.jpg'
            },
            included: ['2 Photographers', '1 Videographer', 'Drone coverage', 'Same-day edit', 'Premium album (60 pages)', 'All edited photos']
        },
        {
            id: 'entertainment',
            name: 'Music & Entertainment',
            icon: 'Music',
            vendor: {
                name: 'DJ Rhythm Entertainment',
                description: 'Professional DJ with sound & lighting',
                price: 75000,
                rating: 4.7,
                image: '/entertainment/dj.jpg'
            },
            included: ['DJ with sound system', 'LED dance floor', 'Dhol players for baraat', 'Fog machine', 'Party lights']
        },
        {
            id: 'makeup',
            name: 'Makeup & Styling',
            icon: 'Brush',
            vendor: {
                name: 'Glamour by Neha',
                description: 'Celebrity makeup artist - HD airbrush',
                price: 35000,
                rating: 4.9,
                image: '/makeup/neha.jpg'
            },
            included: ['Bridal makeup', 'Hair styling', 'Draping assistance', '2 touch-ups during event']
        },
    ]
}

const getCategoryIcon = (iconName: string) => {
    const icons: Record<string, any> = {
        Building2, UtensilsCrossed, Camera, Sparkles, Music, Brush, Car
    }
    return icons[iconName] || Sparkles
}

export default function ProposalPreviewPage() {
    const params = useParams()
    const eventId = params.id as string
    const proposalId = params.proposalId as string

    const [event, setEvent] = useState<Event | null>(null)

    useEffect(() => {
        const loadEvent = async () => {
            const data = await eventRepository.findById(eventId)
            setEvent(data)
        }
        loadEvent()
    }, [eventId])

    const totalAmount = MOCK_PROPOSAL.categories.reduce((sum, cat) => sum + cat.vendor.price, 0)
    const platformFee = Math.round(totalAmount * 0.02)
    const grandTotal = totalAmount + platformFee

    return (
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-rose-50">
            {/* Header */}
            <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
                <div className="max-w-5xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link href={`/planner/events/${eventId}/proposal`}>
                                <Button variant="ghost" size="sm">
                                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                                </Button>
                            </Link>
                            <div>
                                <h1 className="font-bold text-gray-900">{event?.name || 'Event'}</h1>
                                <p className="text-sm text-gray-500">Proposal • Valid until {MOCK_PROPOSAL.validUntil}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Badge className="bg-blue-100 text-blue-700">Preview Mode</Badge>
                            <Button variant="outline" size="sm">
                                <Download className="w-4 h-4 mr-2" /> PDF
                            </Button>
                            <Button size="sm" className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600">
                                <Send className="w-4 h-4 mr-2" /> Send to Client
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div className="bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 text-white">
                <div className="max-w-5xl mx-auto px-6 py-16 text-center">
                    <p className="text-white/70 uppercase tracking-wider text-sm mb-2">Event Proposal</p>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">{event?.name || 'Your Special Day'}</h1>
                    <div className="flex items-center justify-center gap-8 text-white/90">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5" />
                            <span>{event?.date || 'Date TBD'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="w-5 h-5" />
                            <span>{event?.guestCount || 350} Guests</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="w-5 h-5" />
                            <span>{event?.city || 'Jaipur'}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-5xl mx-auto px-6 py-12">

                {/* Planner Note */}
                <Card className="mb-8 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
                    <CardContent className="py-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                                <Sparkles className="w-6 h-6 text-amber-600" />
                            </div>
                            <div>
                                <p className="font-medium text-amber-800 mb-1">A Note from Your Planner</p>
                                <p className="text-amber-700">{MOCK_PROPOSAL.plannerNotes}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Category Sections */}
                <div className="space-y-6">
                    {MOCK_PROPOSAL.categories.map((category, index) => {
                        const Icon = getCategoryIcon(category.icon)
                        return (
                            <Card key={category.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="flex">
                                    {/* Left - Category Info */}
                                    <div className="w-16 bg-gradient-to-b from-orange-500 to-rose-500 flex items-center justify-center">
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>

                                    {/* Main Content */}
                                    <div className="flex-1 p-6">
                                        <div className="flex items-start justify-between mb-4">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900">{category.name}</h3>
                                                <p className="text-xl font-semibold text-orange-600">{category.vendor.name}</p>
                                                <p className="text-gray-500 text-sm mt-1">{category.vendor.description}</p>
                                                <div className="flex items-center gap-1 mt-2">
                                                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                                                    <span className="text-sm font-medium">{category.vendor.rating}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-gray-900">
                                                    ₹{(category.vendor.price / 100000).toFixed(2)}L
                                                </p>
                                            </div>
                                        </div>

                                        {/* Included Items */}
                                        <div className="flex flex-wrap gap-2">
                                            {category.included.map((item, i) => (
                                                <span key={i} className="inline-flex items-center gap-1 text-sm bg-green-50 text-green-700 px-3 py-1 rounded-full">
                                                    <Check className="w-3 h-3" /> {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        )
                    })}
                </div>

                {/* Total Section */}
                <Card className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
                    <CardContent className="py-8">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm mb-1">Total Investment</p>
                                <p className="text-4xl font-bold">₹{(grandTotal / 100000).toFixed(2)}L</p>
                                <p className="text-gray-400 text-sm mt-2">
                                    Subtotal: ₹{(totalAmount / 100000).toFixed(2)}L + Platform Fee: ₹{(platformFee / 1000).toFixed(0)}K
                                </p>
                            </div>
                            <Button size="lg" className="bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-lg px-8">
                                Approve Proposal
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Contact Section */}
                <div className="mt-12 text-center">
                    <p className="text-gray-500 mb-4">Questions about this proposal?</p>
                    <div className="flex items-center justify-center gap-4">
                        <Button variant="outline" className="gap-2">
                            <Phone className="w-4 h-4" /> Call Planner
                        </Button>
                        <Button variant="outline" className="gap-2">
                            <Mail className="w-4 h-4" /> Send Message
                        </Button>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center text-sm text-gray-400">
                    <p>This proposal is valid until {MOCK_PROPOSAL.validUntil}</p>
                    <p className="mt-1">Prices subject to change after validity period</p>
                </div>
            </div>
        </div>
    )
}
