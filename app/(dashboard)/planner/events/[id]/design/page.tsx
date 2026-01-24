'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import {
    Calendar, MapPin, Palette, UtensilsCrossed, Music, Users,
    IndianRupee, Check, Plus, X, Upload,
    Store, FileText, Send, ArrowLeft, Trash2
} from 'lucide-react'
import Link from 'next/link'
import { useEventContext, EventData } from '@/components/providers/event-provider'

export default function EventDesignPage() {
    const params = useParams()
    const router = useRouter()
    const eventId = params.id as string

    const {
        getEventById,
        setActiveEvent,
        activeEvent,
        removeVendorFromEvent,
        updateDesignNotes,
        sendProposal
    } = useEventContext()

    const [designNotes, setDesignNotes] = useState('')

    // Load event on mount
    useEffect(() => {
        const event = getEventById(eventId)
        if (event) {
            setActiveEvent(event)
            setDesignNotes(event.designNotes || '')
        }
    }, [eventId, getEventById, setActiveEvent])

    // Update notes in context when changed
    const handleNotesChange = (notes: string) => {
        setDesignNotes(notes)
        updateDesignNotes(notes)
    }

    // Handle send proposal
    const handleSendProposal = () => {
        const token = sendProposal()
        router.push(`/planner/events/${eventId}/proposal?token=${token}`)
    }

    // Handle generate proposal
    const handleGenerateProposal = () => {
        router.push(`/planner/events/${eventId}/proposal`)
    }

    if (!activeEvent) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px]">
                <Store className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-gray-500">Event not found</p>
                <Link href="/planner/events">
                    <Button variant="outline" className="mt-4 gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back to Events
                    </Button>
                </Link>
            </div>
        )
    }

    const totalCost = activeEvent.selectedVendors.reduce((sum, v) => sum + v.cost, 0)
    const budget = activeEvent.requirements?.basics?.budget || 3000000
    const budgetUtilization = Math.round((totalCost / budget) * 100)

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-start">
                <div>
                    <Link href="/planner/events" className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1 mb-1">
                        <ArrowLeft className="w-3 h-3" /> Back to Events
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900">{activeEvent.name}</h1>
                    <p className="text-gray-500">Event Design Dashboard</p>
                </div>
                <div className="flex gap-2">
                    <Badge
                        variant={activeEvent.proposalLocked ? 'default' : 'secondary'}
                        className="px-3 py-1"
                    >
                        {activeEvent.proposalLocked ? '🔒 Approved' :
                            activeEvent.status === 'proposal_sent' ? '📤 Proposal Sent' :
                                '🎨 Designing'}
                    </Badge>
                    {activeEvent.proposalVersion > 1 && (
                        <Badge variant="outline" className="px-3 py-1">
                            v{activeEvent.proposalVersion}
                        </Badge>
                    )}
                    <Button
                        className="gap-2 bg-green-600 hover:bg-green-700"
                        disabled={activeEvent.selectedVendors.length === 0 || activeEvent.proposalLocked}
                        onClick={handleGenerateProposal}
                    >
                        <FileText className="w-4 h-4" /> Generate Proposal
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
                {/* Left Column - Client Requirements */}
                <div className="space-y-4">
                    <Card className="p-4 bg-gray-50">
                        <h2 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <Users className="w-4 h-4" /> Client Requirements
                        </h2>

                        {/* Event Basics */}
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-gray-400" />
                                <span>{activeEvent.requirements?.basics?.eventDate || 'Date TBD'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-gray-400" />
                                <span>{activeEvent.requirements?.basics?.guestCount || 0} guests</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <IndianRupee className="w-4 h-4 text-gray-400" />
                                <span>Budget: ₹{(budget / 100000).toFixed(1)}L</span>
                            </div>
                        </div>

                        <hr className="my-3" />

                        {/* Venue Preferences */}
                        <div className="mb-3">
                            <h4 className="text-xs font-medium text-gray-500 uppercase mb-1">Venue</h4>
                            <p className="text-sm capitalize">
                                {activeEvent.requirements?.venue?.type || 'Any'} in {activeEvent.requirements?.venue?.venueCity || 'TBD'}
                            </p>
                        </div>

                        {/* Style Preferences */}
                        <div className="mb-3">
                            <h4 className="text-xs font-medium text-gray-500 uppercase mb-1">Style</h4>
                            <div className="flex items-center gap-2">
                                <span className="text-sm">{activeEvent.requirements?.themeDecor?.themeName || 'TBD'}</span>
                                <div className="flex gap-1">
                                    {activeEvent.requirements?.themeDecor?.colorPalette?.slice(0, 3).map((c, i) => (
                                        <div key={i} className="w-4 h-4 rounded-full border" style={{ backgroundColor: c }} />
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Food Preferences */}
                        <div className="mb-3">
                            <h4 className="text-xs font-medium text-gray-500 uppercase mb-1">Food</h4>
                            <p className="text-sm">{activeEvent.requirements?.catering?.cuisineTypes?.join(', ') || 'TBD'}</p>
                            <p className="text-xs text-gray-500">
                                {activeEvent.requirements?.catering?.dietaryOptions?.join(' + ') || ''}
                            </p>
                        </div>

                        {/* Entertainment */}
                        <div className="mb-3">
                            <h4 className="text-xs font-medium text-gray-500 uppercase mb-1">Entertainment</h4>
                            <p className="text-sm capitalize">
                                {activeEvent.requirements?.entertainment?.entertainmentType?.replace('_', ' ') || 'TBD'}
                            </p>
                        </div>

                        {/* Special Notes */}
                        {activeEvent.requirements?.basics?.clientVision && (
                            <div className="p-2 bg-amber-50 rounded text-xs text-amber-800 italic">
                                "{activeEvent.requirements.basics.clientVision}"
                            </div>
                        )}
                    </Card>
                </div>

                {/* Middle Column - Selected Vendors */}
                <div className="space-y-4">
                    <Card className="p-4">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-semibold text-gray-700 flex items-center gap-2">
                                <Check className="w-4 h-4" /> Selected Vendors ({activeEvent.selectedVendors.length})
                            </h2>
                            <Link href={`/showroom?eventId=${eventId}`}>
                                <Button size="sm" className="gap-2 bg-indigo-600 hover:bg-indigo-700">
                                    <Store className="w-4 h-4" /> Add from Showroom
                                </Button>
                            </Link>
                        </div>

                        {activeEvent.selectedVendors.length === 0 ? (
                            <div className="text-center py-8 text-gray-400">
                                <Store className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p>No vendors selected yet</p>
                                <p className="text-sm">Browse the Showroom to add vendors</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {activeEvent.selectedVendors.map((vendor) => (
                                    <div key={vendor.id} className="p-3 border rounded-lg flex justify-between items-center group">
                                        <div>
                                            <div className="font-medium text-sm">{vendor.name}</div>
                                            <div className="text-xs text-gray-500">{vendor.category} • {vendor.service}</div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="text-right">
                                                <div className="font-medium text-sm text-green-600">
                                                    ₹{(vendor.cost / 1000).toFixed(0)}K
                                                </div>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 h-8 w-8"
                                                onClick={() => removeVendorFromEvent(vendor.id)}
                                                disabled={activeEvent.proposalLocked}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Quick Add Categories */}
                        <div className="grid grid-cols-3 gap-2 mt-4">
                            {['venue', 'catering', 'decor', 'photography', 'entertainment'].map((cat) => {
                                const hasVendor = activeEvent.selectedVendors.some(v =>
                                    v.category.toLowerCase() === cat
                                )
                                return (
                                    <Link key={cat} href={`/showroom?category=${cat}&eventId=${eventId}`}>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className={`w-full text-xs gap-1 capitalize ${hasVendor ? 'border-green-500 text-green-600' : ''}`}
                                        >
                                            {hasVendor ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                                            {cat}
                                        </Button>
                                    </Link>
                                )
                            })}
                        </div>
                    </Card>

                    {/* Design Notes */}
                    <Card className="p-4">
                        <h3 className="font-semibold text-gray-700 mb-2">Design Notes</h3>
                        <Textarea
                            placeholder="Add your design notes, ideas, and decisions here..."
                            value={designNotes}
                            onChange={(e) => handleNotesChange(e.target.value)}
                            rows={4}
                            className="resize-none"
                            disabled={activeEvent.proposalLocked}
                        />
                    </Card>
                </div>

                {/* Right Column - Budget & Actions */}
                <div className="space-y-4">
                    {/* Budget Tracker */}
                    <Card className="p-4">
                        <h2 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <IndianRupee className="w-4 h-4" /> Budget Tracker
                        </h2>

                        {/* Progress Bar */}
                        <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden mb-2">
                            <div
                                className={`h-full transition-all ${budgetUtilization > 100 ? 'bg-red-500' :
                                    budgetUtilization > 80 ? 'bg-amber-500' : 'bg-green-500'
                                    }`}
                                style={{ width: `${Math.min(budgetUtilization, 100)}%` }}
                            />
                        </div>

                        <div className="flex justify-between text-sm mb-4">
                            <span>₹{(totalCost / 100000).toFixed(1)}L used</span>
                            <span className={budgetUtilization > 100 ? 'text-red-600 font-medium' : ''}>
                                {budgetUtilization}% of ₹{(budget / 100000).toFixed(1)}L
                            </span>
                        </div>

                        {/* Cost Breakdown */}
                        <div className="space-y-2 text-sm">
                            {activeEvent.selectedVendors.map((v) => (
                                <div key={v.id} className="flex justify-between">
                                    <span className="text-gray-600 capitalize">{v.category}</span>
                                    <span>₹{(v.cost / 1000).toFixed(0)}K</span>
                                </div>
                            ))}
                            {activeEvent.selectedVendors.length > 0 && (
                                <>
                                    <hr className="my-2" />
                                    <div className="flex justify-between font-medium">
                                        <span>Subtotal</span>
                                        <span>₹{(totalCost / 100000).toFixed(1)}L</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500">
                                        <span>Platform Fee (2%)</span>
                                        <span>₹{(totalCost * 0.02 / 1000).toFixed(0)}K</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span className="text-green-600">₹{((totalCost * 1.02) / 100000).toFixed(2)}L</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </Card>

                    {/* Mood Board */}
                    <Card className="p-4">
                        <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                            <Palette className="w-4 h-4" /> Mood Board
                        </h3>
                        <div className="border-2 border-dashed rounded-lg p-4 text-center text-gray-400">
                            <Upload className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            <p className="text-sm">Drag images here or click to upload</p>
                            <Button variant="outline" size="sm" className="mt-2">
                                Upload Images
                            </Button>
                        </div>
                    </Card>

                    {/* Quick Actions */}
                    <Card className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
                        <h3 className="font-semibold text-indigo-700 mb-3">Ready to Share?</h3>
                        <div className="space-y-2">
                            <Button
                                className="w-full gap-2"
                                variant="outline"
                                onClick={handleGenerateProposal}
                                disabled={activeEvent.selectedVendors.length === 0}
                            >
                                <FileText className="w-4 h-4" /> Preview Proposal
                            </Button>
                            <Button
                                className="w-full gap-2 bg-green-600 hover:bg-green-700"
                                onClick={handleSendProposal}
                                disabled={activeEvent.selectedVendors.length === 0 || activeEvent.proposalLocked}
                            >
                                <Send className="w-4 h-4" /> Send to Client
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
