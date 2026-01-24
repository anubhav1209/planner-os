'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
    Search, Star, Check, Plus, X, ChevronRight,
    Camera, UtensilsCrossed, Palette, Music, Building, Cake, Flower2,
    Send, Clock, CheckCircle2, XCircle
} from 'lucide-react'
import { toast } from 'sonner'
import type { Event, Vendor } from '@/types/domain'
import {
    createBookingRequest,
    getExistingRequest,
    getRequestsForEvent,
    type BookingRequest
} from '@/lib/stores/booking-requests'

interface VendorPanelProps {
    event: Event
    shortlist: { confirmed: Vendor[]; maybe: Vendor[] }
    onUpdateShortlist: (shortlist: { confirmed: Vendor[]; maybe: Vendor[] }) => void
    onNext: () => void
}

const CATEGORIES = [
    { id: 'photography', label: 'Photography', icon: Camera },
    { id: 'catering', label: 'Catering', icon: UtensilsCrossed },
    { id: 'decor', label: 'Decor', icon: Palette },
    { id: 'music', label: 'Music/DJ', icon: Music },
    { id: 'venue', label: 'Venue', icon: Building },
    { id: 'cake', label: 'Cake', icon: Cake },
    { id: 'florist', label: 'Florist', icon: Flower2 },
]

// Mock vendors data
const MOCK_VENDORS: Vendor[] = [
    { id: 'v1', name: 'Royal Photography', category: 'photography', basePrice: 60000, rating: 4.8, reviewCount: 45, city: 'Mumbai', isVerified: true, isActive: true, serviceAreas: ['Mumbai'], priceRange: 'premium', currency: 'INR', images: [], createdAt: '', updatedAt: '', description: 'Premium candid & traditional', phone: '', email: '' },
    { id: 'v2', name: 'Click Studios', category: 'photography', basePrice: 45000, rating: 4.5, reviewCount: 32, city: 'Mumbai', isVerified: true, isActive: true, serviceAreas: ['Mumbai'], priceRange: 'mid', currency: 'INR', images: [], createdAt: '', updatedAt: '', description: 'Modern wedding photography', phone: '', email: '' },
    { id: 'v3', name: 'Memories Forever', category: 'photography', basePrice: 85000, rating: 4.9, reviewCount: 67, city: 'Mumbai', isVerified: true, isActive: true, serviceAreas: ['Mumbai'], priceRange: 'luxury', currency: 'INR', images: [], createdAt: '', updatedAt: '', description: 'Cinematic videos + photos', phone: '', email: '' },
    { id: 'v4', name: 'Taste of India Caterers', category: 'catering', basePrice: 800, rating: 4.6, reviewCount: 89, city: 'Mumbai', isVerified: true, isActive: true, serviceAreas: ['Mumbai'], priceRange: 'mid', currency: 'INR', images: [], createdAt: '', updatedAt: '', description: 'Multi-cuisine specialists', phone: '', email: '' },
    { id: 'v5', name: 'Royal Feast', category: 'catering', basePrice: 1200, rating: 4.8, reviewCount: 56, city: 'Mumbai', isVerified: true, isActive: true, serviceAreas: ['Mumbai'], priceRange: 'premium', currency: 'INR', images: [], createdAt: '', updatedAt: '', description: 'Luxury wedding catering', phone: '', email: '' },
    { id: 'v6', name: 'Dream Decor', category: 'decor', basePrice: 75000, rating: 4.7, reviewCount: 34, city: 'Mumbai', isVerified: true, isActive: true, serviceAreas: ['Mumbai'], priceRange: 'premium', currency: 'INR', images: [], createdAt: '', updatedAt: '', description: 'Themed wedding decor', phone: '', email: '' },
    { id: 'v7', name: 'Elegant Events', category: 'decor', basePrice: 50000, rating: 4.4, reviewCount: 28, city: 'Mumbai', isVerified: true, isActive: true, serviceAreas: ['Mumbai'], priceRange: 'mid', currency: 'INR', images: [], createdAt: '', updatedAt: '', description: 'Classic wedding setups', phone: '', email: '' },
    { id: 'v8', name: 'DJ Beats', category: 'music', basePrice: 25000, rating: 4.5, reviewCount: 42, city: 'Mumbai', isVerified: true, isActive: true, serviceAreas: ['Mumbai'], priceRange: 'mid', currency: 'INR', images: [], createdAt: '', updatedAt: '', description: 'Wedding DJ & sound', phone: '', email: '' },
]

export function VendorPanel({ event, shortlist, onUpdateShortlist, onNext }: VendorPanelProps) {
    const [selectedCategory, setSelectedCategory] = useState('photography')
    const [searchQuery, setSearchQuery] = useState('')
    const [compareMode, setCompareMode] = useState(false)
    const [compareList, setCompareList] = useState<string[]>([])
    const [sentRequests, setSentRequests] = useState<Record<string, BookingRequest>>({})
    const [sending, setSending] = useState<string | null>(null)

    // Load existing requests for this event on mount
    useEffect(() => {
        const requests = getRequestsForEvent(event.id)
        const requestMap: Record<string, BookingRequest> = {}
        requests.forEach(r => {
            requestMap[`${r.vendorId}-${r.category}`] = r
        })
        setSentRequests(requestMap)
    }, [event.id])

    const filteredVendors = MOCK_VENDORS.filter(v =>
        v.category === selectedCategory &&
        v.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

    const isInShortlist = (vendorId: string) => {
        return shortlist.confirmed.some(v => v.id === vendorId) ||
            shortlist.maybe.some(v => v.id === vendorId)
    }

    const addToConfirmed = (vendor: Vendor) => {
        if (!isInShortlist(vendor.id)) {
            onUpdateShortlist({
                ...shortlist,
                confirmed: [...shortlist.confirmed, vendor]
            })
        }
    }

    const addToMaybe = (vendor: Vendor) => {
        if (!isInShortlist(vendor.id)) {
            onUpdateShortlist({
                ...shortlist,
                maybe: [...shortlist.maybe, vendor]
            })
        }
    }

    const removeFromShortlist = (vendorId: string) => {
        onUpdateShortlist({
            confirmed: shortlist.confirmed.filter(v => v.id !== vendorId),
            maybe: shortlist.maybe.filter(v => v.id !== vendorId)
        })
    }

    const toggleCompare = (vendorId: string) => {
        if (compareList.includes(vendorId)) {
            setCompareList(compareList.filter(id => id !== vendorId))
        } else if (compareList.length < 3) {
            setCompareList([...compareList, vendorId])
        }
    }

    // Send booking request to vendor
    const sendRequestToVendor = async (vendor: Vendor) => {
        setSending(vendor.id)

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800))

        const request = createBookingRequest({
            eventId: event.id,
            eventName: event.clientName ? `${event.clientName} ${event.type || 'Event'}` : event.name || 'Event',
            eventDate: event.date || '',
            venue: event.venueName || 'TBD',
            city: event.city || '',
            guestCount: event.guestCount || 0,
            category: vendor.category,
            service: vendor.description || vendor.category,
            budget: vendor.basePrice || 0,
            vendorId: vendor.id,
            vendorName: vendor.name,
            plannerId: 'planner-001',
            plannerName: 'Elite Dream Planners',
            clientName: event.clientName || 'Client',
            status: 'pending'
        })

        setSentRequests(prev => ({
            ...prev,
            [`${vendor.id}-${vendor.category}`]: request
        }))

        setSending(null)
        toast.success(`Request sent to ${vendor.name}!`)
    }

    const getRequestStatus = (vendor: Vendor): BookingRequest | null => {
        return sentRequests[`${vendor.id}-${vendor.category}`] || null
    }

    const totalConfirmed = shortlist.confirmed.reduce((sum, v) => sum + (v.basePrice || 0), 0)

    return (
        <div className="flex h-[600px]">
            {/* Left Sidebar - Categories */}
            <div className="w-48 border-r bg-gray-50 p-4">
                <p className="text-xs font-medium text-gray-500 mb-3">CATEGORIES</p>
                <div className="space-y-1">
                    {CATEGORIES.map(cat => {
                        const Icon = cat.icon
                        const count = MOCK_VENDORS.filter(v => v.category === cat.id).length
                        const confirmedCount = shortlist.confirmed.filter(v => v.category === cat.id).length

                        return (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${selectedCategory === cat.id
                                    ? 'bg-orange-100 text-orange-700 font-medium'
                                    : 'hover:bg-gray-100 text-gray-700'
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                <span className="flex-1 text-left">{cat.label}</span>
                                {confirmedCount > 0 && (
                                    <span className="w-5 h-5 rounded-full bg-green-500 text-white text-xs flex items-center justify-center">
                                        {confirmedCount}
                                    </span>
                                )}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Middle - Vendor List */}
            <div className="flex-1 p-4 overflow-y-auto">
                <div className="flex items-center gap-3 mb-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            placeholder="Search vendors..."
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <Button
                        variant={compareMode ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCompareMode(!compareMode)}
                    >
                        Compare {compareList.length > 0 && `(${compareList.length})`}
                    </Button>
                </div>

                {/* Compare View */}
                {compareMode && compareList.length > 0 && (
                    <Card className="mb-4 bg-blue-50 border-blue-200">
                        <CardContent className="py-4">
                            <div className="flex gap-4 overflow-x-auto">
                                {compareList.map(id => {
                                    const vendor = MOCK_VENDORS.find(v => v.id === id)
                                    if (!vendor) return null
                                    return (
                                        <div key={id} className="flex-1 min-w-[200px] bg-white rounded-lg p-4 border">
                                            <div className="flex items-center justify-between mb-2">
                                                <p className="font-medium">{vendor.name}</p>
                                                <button onClick={() => toggleCompare(id)}>
                                                    <X className="w-4 h-4 text-gray-400" />
                                                </button>
                                            </div>
                                            <div className="space-y-1 text-sm">
                                                <p className="text-green-600 font-bold">₹{vendor.basePrice?.toLocaleString()}</p>
                                                <p className="flex items-center gap-1">
                                                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                                    {vendor.rating} ({vendor.reviewCount})
                                                </p>
                                            </div>
                                            <Button
                                                size="sm"
                                                className="w-full mt-3 bg-green-600 hover:bg-green-700"
                                                onClick={() => { addToConfirmed(vendor); toggleCompare(id); }}
                                            >
                                                <Check className="w-3 h-3 mr-1" /> Select
                                            </Button>
                                        </div>
                                    )
                                })}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Vendor Cards */}
                <div className="space-y-3">
                    {filteredVendors.map(vendor => (
                        <Card key={vendor.id} className={`transition-all ${isInShortlist(vendor.id) ? 'ring-2 ring-green-500' : ''}`}>
                            <CardContent className="py-4 flex items-center gap-4">
                                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                    <Camera className="w-6 h-6 text-gray-400" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p className="font-medium text-gray-900">{vendor.name}</p>
                                        {vendor.isVerified && (
                                            <Badge className="bg-blue-100 text-blue-700 text-xs">Verified</Badge>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-500 truncate">{vendor.description}</p>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="flex items-center gap-1 text-sm">
                                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                            {vendor.rating}
                                        </span>
                                        <span className="text-sm text-gray-400">({vendor.reviewCount} reviews)</span>
                                        <span className="text-sm text-green-600 font-medium">
                                            ₹{vendor.basePrice?.toLocaleString()}
                                            {vendor.category === 'catering' && '/plate'}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {compareMode && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => toggleCompare(vendor.id)}
                                            disabled={compareList.length >= 3 && !compareList.includes(vendor.id)}
                                        >
                                            {compareList.includes(vendor.id) ? 'Remove' : 'Compare'}
                                        </Button>
                                    )}
                                    {isInShortlist(vendor.id) ? (
                                        <Button variant="outline" size="sm" onClick={() => removeFromShortlist(vendor.id)}>
                                            <X className="w-4 h-4 mr-1" /> Remove
                                        </Button>
                                    ) : (
                                        <>
                                            <Button variant="outline" size="sm" onClick={() => addToMaybe(vendor)}>
                                                Maybe
                                            </Button>
                                            <Button size="sm" className="bg-green-600 hover:bg-green-700" onClick={() => addToConfirmed(vendor)}>
                                                <Plus className="w-4 h-4 mr-1" /> Add
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Right Sidebar - Shortlist */}
            <div className="w-64 border-l bg-gray-50 p-4">
                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-medium text-gray-700">Shortlist</p>
                    <Badge className="bg-orange-100 text-orange-700">
                        {shortlist.confirmed.length + shortlist.maybe.length}
                    </Badge>
                </div>

                {/* Confirmed */}
                <div className="mb-4">
                    <p className="text-xs font-medium text-green-600 mb-2">✓ CONFIRMED ({shortlist.confirmed.length})</p>
                    <div className="space-y-2">
                        {shortlist.confirmed.map(vendor => {
                            const request = getRequestStatus(vendor)
                            const isSending = sending === vendor.id

                            return (
                                <div key={vendor.id} className="bg-white rounded-lg p-2 border border-green-200">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium truncate">{vendor.name}</p>
                                            <p className="text-xs text-green-600">₹{vendor.basePrice?.toLocaleString()}</p>
                                        </div>
                                        <button onClick={() => removeFromShortlist(vendor.id)}>
                                            <X className="w-4 h-4 text-gray-400 hover:text-red-500" />
                                        </button>
                                    </div>

                                    {/* Request Status */}
                                    {request ? (
                                        <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${request.status === 'accepted' ? 'bg-green-100 text-green-700' :
                                                request.status === 'declined' ? 'bg-red-100 text-red-600' :
                                                    'bg-amber-100 text-amber-700'
                                            }`}>
                                            {request.status === 'accepted' && <CheckCircle2 className="w-3 h-3" />}
                                            {request.status === 'declined' && <XCircle className="w-3 h-3" />}
                                            {request.status === 'pending' && <Clock className="w-3 h-3" />}
                                            <span className="capitalize">{request.status}</span>
                                        </div>
                                    ) : (
                                        <Button
                                            size="sm"
                                            className="w-full h-7 text-xs bg-blue-600 hover:bg-blue-700"
                                            onClick={() => sendRequestToVendor(vendor)}
                                            disabled={isSending}
                                        >
                                            {isSending ? (
                                                <>Sending...</>
                                            ) : (
                                                <><Send className="w-3 h-3 mr-1" /> Send Request</>
                                            )}
                                        </Button>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Maybe */}
                <div className="mb-4">
                    <p className="text-xs font-medium text-amber-600 mb-2">? MAYBE ({shortlist.maybe.length})</p>
                    <div className="space-y-2">
                        {shortlist.maybe.map(vendor => (
                            <div key={vendor.id} className="bg-white rounded-lg p-2 border border-amber-200 flex items-center gap-2">
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium truncate">{vendor.name}</p>
                                    <p className="text-xs text-amber-600">₹{vendor.basePrice?.toLocaleString()}</p>
                                </div>
                                <button onClick={() => removeFromShortlist(vendor.id)}>
                                    <X className="w-4 h-4 text-gray-400 hover:text-red-500" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Total */}
                <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-500">Confirmed Total</span>
                        <span className="font-bold text-green-600">₹{totalConfirmed.toLocaleString()}</span>
                    </div>
                </div>

                <Button onClick={onNext} className="w-full mt-4 bg-orange-500 hover:bg-orange-600">
                    Continue <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
            </div>
        </div>
    )
}
