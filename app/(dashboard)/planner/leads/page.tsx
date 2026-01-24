'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import {
    Phone, Mail, Calendar, IndianRupee, Users,
    Search, Plus, AlertTriangle, Clock, Star,
    TrendingUp, PhoneCall, MessageSquare
} from 'lucide-react'

// Mock leads data with follow-up tracking
const MOCK_LEADS = [
    {
        id: 'l1',
        name: 'Priya Kapoor',
        email: 'priya.kapoor@email.com',
        phone: '+91 98765 43210',
        eventType: 'Wedding',
        eventDate: '2025-03-15',
        budget: 2500000,
        guestCount: 500,
        source: 'instagram',
        status: 'NEW',
        score: 85,
        lastContact: null, // Never contacted - URGENT!
        createdAt: '2024-12-25',
        notes: 'Referred by Mehta family. Looking for luxury wedding.'
    },
    {
        id: 'l2',
        name: 'Rahul Malhotra',
        email: 'rahul.m@company.com',
        phone: '+91 87654 32109',
        eventType: 'Corporate',
        eventDate: '2025-02-20',
        budget: 1500000,
        guestCount: 300,
        source: 'website',
        status: 'CONTACTED',
        score: 72,
        lastContact: '2024-12-24', // 5 days ago - needs follow-up
        createdAt: '2024-12-20',
        notes: 'Annual company meet. Decision by Jan 10.'
    },
    {
        id: 'l3',
        name: 'Anita Sharma',
        email: 'anita.sharma@gmail.com',
        phone: '+91 76543 21098',
        eventType: 'Anniversary',
        eventDate: '2025-01-25',
        budget: 800000,
        guestCount: 150,
        source: 'referral',
        status: 'QUALIFIED',
        score: 90,
        lastContact: '2024-12-28', // yesterday - OK
        createdAt: '2024-12-15',
        notes: 'Ready to book. Waiting for venue confirmation.'
    },
    {
        id: 'l4',
        name: 'Vikram Patel',
        email: 'vikram.p@startup.io',
        phone: '+91 65432 10987',
        eventType: 'Birthday',
        eventDate: '2025-02-14',
        budget: 500000,
        guestCount: 100,
        source: 'phone',
        status: 'NEW',
        score: 60,
        lastContact: null, // Never contacted
        createdAt: '2024-12-28',
        notes: '50th birthday for father. Wants surprise element.'
    },
    {
        id: 'l5',
        name: 'Meera Reddy',
        email: 'meera.r@email.com',
        phone: '+91 54321 09876',
        eventType: 'Wedding',
        eventDate: '2025-04-20',
        budget: 3500000,
        guestCount: 800,
        source: 'whatsapp',
        status: 'CONTACTED',
        score: 78,
        lastContact: '2024-12-22', // 7 days ago - URGENT
        createdAt: '2024-12-18',
        notes: 'South Indian wedding. Looking for authentic vendors.'
    },
]

function getDaysSinceContact(lastContact: string | null): number {
    if (!lastContact) return 999 // Never contacted
    const last = new Date(lastContact)
    const now = new Date()
    return Math.floor((now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24))
}

function getFollowUpAlert(lastContact: string | null) {
    const days = getDaysSinceContact(lastContact)

    if (days === 999) {
        return {
            type: 'urgent',
            label: '🔴 Never contacted!',
            bgColor: 'bg-red-100 text-red-700 border-red-200'
        }
    }
    if (days >= 5) {
        return {
            type: 'warning',
            label: `⚠️ ${days} days since contact`,
            bgColor: 'bg-orange-100 text-orange-700 border-orange-200'
        }
    }
    if (days >= 3) {
        return {
            type: 'info',
            label: `${days} days ago`,
            bgColor: 'bg-yellow-100 text-yellow-700 border-yellow-200'
        }
    }
    return {
        type: 'ok',
        label: days === 0 ? 'Today' : days === 1 ? 'Yesterday' : `${days} days ago`,
        bgColor: 'bg-green-100 text-green-700 border-green-200'
    }
}

function getStatusBadge(status: string) {
    switch (status) {
        case 'NEW': return 'bg-blue-100 text-blue-700'
        case 'CONTACTED': return 'bg-purple-100 text-purple-700'
        case 'QUALIFIED': return 'bg-green-100 text-green-700'
        case 'CONVERTED': return 'bg-emerald-100 text-emerald-700'
        case 'LOST': return 'bg-gray-100 text-gray-700'
        default: return 'bg-gray-100 text-gray-700'
    }
}

function getSourceIcon(source: string) {
    switch (source) {
        case 'instagram': return '📸'
        case 'whatsapp': return '💬'
        case 'website': return '🌐'
        case 'referral': return '🤝'
        case 'phone': return '📞'
        default: return '📧'
    }
}

export default function LeadsPage() {
    const [searchQuery, setSearchQuery] = useState('')
    const [statusFilter, setStatusFilter] = useState('')
    const [leads] = useState(MOCK_LEADS)

    // Calculate stats
    const needsFollowUp = leads.filter(l => getDaysSinceContact(l.lastContact) >= 3).length
    const neverContacted = leads.filter(l => !l.lastContact).length

    const filteredLeads = leads.filter(lead => {
        const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            lead.email.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesStatus = !statusFilter || lead.status === statusFilter
        return matchesSearch && matchesStatus
    })

    // Sort by urgency: never contacted first, then by days since contact
    const sortedLeads = [...filteredLeads].sort((a, b) => {
        const daysA = getDaysSinceContact(a.lastContact)
        const daysB = getDaysSinceContact(b.lastContact)
        return daysB - daysA
    })

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Leads</h1>
                    <p className="text-gray-500">{leads.length} total leads</p>
                </div>
                <Link href="/planner/leads/new">
                    <Button className="bg-indigo-600 hover:bg-indigo-700 gap-2">
                        <Plus className="w-4 h-4" /> New Lead
                    </Button>
                </Link>
            </div>

            {/* Follow-up Alert Banner */}
            {needsFollowUp > 0 && (
                <Card className="p-4 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-500 rounded-lg">
                                <AlertTriangle className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-orange-900">Follow-up Required</h3>
                                <p className="text-sm text-orange-700">
                                    {neverContacted > 0 && <span className="font-bold">{neverContacted} never contacted. </span>}
                                    {needsFollowUp - neverContacted > 0 && <span>{needsFollowUp - neverContacted} not contacted in 3+ days.</span>}
                                </p>
                            </div>
                        </div>
                        <Button variant="outline" className="border-orange-300 text-orange-700 hover:bg-orange-100">
                            Call Now
                        </Button>
                    </div>
                </Card>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <Card className="p-4">
                    <div className="text-2xl font-bold text-gray-900">{leads.length}</div>
                    <div className="text-sm text-gray-500">Total Leads</div>
                </Card>
                <Card className="p-4 border-red-200 bg-red-50">
                    <div className="text-2xl font-bold text-red-600">{neverContacted}</div>
                    <div className="text-sm text-red-600">Never Contacted</div>
                </Card>
                <Card className="p-4 border-orange-200 bg-orange-50">
                    <div className="text-2xl font-bold text-orange-600">{needsFollowUp}</div>
                    <div className="text-sm text-orange-600">Needs Follow-up</div>
                </Card>
                <Card className="p-4">
                    <div className="text-2xl font-bold text-green-600">{leads.filter(l => l.score >= 70).length}</div>
                    <div className="text-sm text-gray-500">Hot Leads</div>
                </Card>
                <Card className="p-4">
                    <div className="text-2xl font-bold text-purple-600">{leads.filter(l => l.status === 'QUALIFIED').length}</div>
                    <div className="text-sm text-gray-500">Qualified</div>
                </Card>
            </div>

            {/* Search & Filters */}
            <div className="flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                        placeholder="Search leads..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                    <option value="">All Statuses</option>
                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="QUALIFIED">Qualified</option>
                    <option value="CONVERTED">Converted</option>
                    <option value="LOST">Lost</option>
                </select>
            </div>

            {/* Leads List */}
            <div className="space-y-3">
                {sortedLeads.map((lead) => {
                    const followUp = getFollowUpAlert(lead.lastContact)

                    return (
                        <Card key={lead.id} className="p-4 hover:shadow-md transition-shadow">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    {/* Header */}
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-semibold text-lg text-gray-900">{lead.name}</h3>
                                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusBadge(lead.status)}`}>
                                            {lead.status}
                                        </span>
                                        <span className="text-lg" title={`Source: ${lead.source}`}>
                                            {getSourceIcon(lead.source)}
                                        </span>
                                        {lead.score >= 70 && (
                                            <span className="flex items-center gap-1 text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                                                <Star className="w-3 h-3 fill-amber-500" /> Hot
                                            </span>
                                        )}
                                    </div>

                                    {/* Contact Info */}
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                                        <span className="flex items-center gap-1">
                                            <Mail className="w-4 h-4" /> {lead.email}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Phone className="w-4 h-4" /> {lead.phone}
                                        </span>
                                    </div>

                                    {/* Event Details */}
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4" /> {lead.eventType} • {new Date(lead.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <IndianRupee className="w-4 h-4" /> {(lead.budget / 100000).toFixed(1)}L
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Users className="w-4 h-4" /> {lead.guestCount} guests
                                        </span>
                                    </div>
                                </div>

                                {/* Right Side - Follow-up Alert + Actions */}
                                <div className="flex flex-col items-end gap-2">
                                    {/* Follow-up Alert */}
                                    <div className={`text-xs px-3 py-1.5 rounded-full border ${followUp.bgColor}`}>
                                        {followUp.label}
                                    </div>

                                    {/* Score */}
                                    <div className="flex items-center gap-1 text-sm">
                                        <TrendingUp className="w-4 h-4 text-indigo-500" />
                                        <span className="font-semibold">{lead.score}</span>
                                        <span className="text-gray-400">score</span>
                                    </div>

                                    {/* Quick Actions */}
                                    <div className="flex gap-2 mt-2">
                                        <Button size="sm" variant="outline" className="gap-1">
                                            <PhoneCall className="w-4 h-4" /> Call
                                        </Button>
                                        <Button size="sm" variant="outline" className="gap-1">
                                            <MessageSquare className="w-4 h-4" /> WhatsApp
                                        </Button>
                                        <Link href={`/planner/leads/${lead.id}`}>
                                            <Button size="sm">View</Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
