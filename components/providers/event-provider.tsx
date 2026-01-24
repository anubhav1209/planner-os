'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'
import { EventPlan, DEFAULT_EVENT_PLAN } from '@/lib/types/event-plan'

// Selected vendor from Showroom
export interface SelectedVendor {
    id: string
    name: string
    category: string
    service: string
    cost: number
    imageUrl?: string
}

// Full event with all data
export interface EventData {
    id: string
    name: string
    status: 'requirements_captured' | 'designing' | 'proposal_sent' | 'approved' | 'in_progress' | 'completed'
    requirements: EventPlan
    selectedVendors: SelectedVendor[]
    designNotes: string
    proposalVersion: number
    proposalLocked: boolean
    createdAt: Date
    updatedAt: Date
}

interface EventContextType {
    // Current active event being edited
    activeEvent: EventData | null
    setActiveEvent: (event: EventData | null) => void

    // All events (mock storage)
    events: EventData[]

    // Create new event from wizard
    createEventFromWizard: (requirements: EventPlan) => string

    // Add vendor to active event
    addVendorToEvent: (vendor: SelectedVendor) => void
    removeVendorFromEvent: (vendorId: string) => void

    // Update design notes
    updateDesignNotes: (notes: string) => void

    // Proposal actions
    sendProposal: () => string // returns shareable token
    lockProposal: () => void
    createNewVersion: () => void

    // Get event by ID
    getEventById: (id: string) => EventData | undefined
}

const EventContext = createContext<EventContextType | undefined>(undefined)

// Mock events for demo
const INITIAL_EVENTS: EventData[] = [
    {
        id: 'evt-001',
        name: 'Sharma Wedding',
        status: 'designing',
        requirements: DEFAULT_EVENT_PLAN,
        selectedVendors: [
            { id: 'v1', name: 'The Grand Palace Hotel', category: 'venue', service: 'Grand Ballroom', cost: 500000 },
            { id: 'c1', name: 'Spice Symphony Caterers', category: 'catering', service: 'Wedding Feast', cost: 480000 },
        ],
        designNotes: 'Client prefers traditional decor with modern touches. Budget is flexible for venue.',
        proposalVersion: 1,
        proposalLocked: false,
        createdAt: new Date('2025-01-15'),
        updatedAt: new Date()
    },
    {
        id: 'evt-002',
        name: 'TechCorp Annual Gala',
        status: 'proposal_sent',
        requirements: {
            ...DEFAULT_EVENT_PLAN,
            basics: { ...DEFAULT_EVENT_PLAN.basics, eventName: 'TechCorp Annual Gala', eventType: 'corporate' }
        },
        selectedVendors: [
            { id: 'v2', name: 'Royal Heritage Lawns', category: 'venue', service: 'Main Lawn', cost: 200000 },
        ],
        designNotes: 'Corporate event - keep it professional.',
        proposalVersion: 2,
        proposalLocked: false,
        createdAt: new Date('2025-02-10'),
        updatedAt: new Date()
    }
]

export function EventProvider({ children }: { children: ReactNode }) {
    const [events, setEvents] = useState<EventData[]>(INITIAL_EVENTS)
    const [activeEvent, setActiveEvent] = useState<EventData | null>(null)

    // Create new event from wizard requirements
    const createEventFromWizard = (requirements: EventPlan): string => {
        const newId = `evt-${Date.now()}`
        const newEvent: EventData = {
            id: newId,
            name: requirements.basics.eventName || 'Untitled Event',
            status: 'requirements_captured',
            requirements,
            selectedVendors: [],
            designNotes: '',
            proposalVersion: 1,
            proposalLocked: false,
            createdAt: new Date(),
            updatedAt: new Date()
        }
        setEvents(prev => [...prev, newEvent])
        setActiveEvent(newEvent)
        return newId
    }

    // Add vendor to active event
    const addVendorToEvent = (vendor: SelectedVendor) => {
        if (!activeEvent) return

        // Check if vendor already added
        if (activeEvent.selectedVendors.find(v => v.id === vendor.id)) return

        const updated = {
            ...activeEvent,
            selectedVendors: [...activeEvent.selectedVendors, vendor],
            status: 'designing' as const,
            updatedAt: new Date()
        }
        setActiveEvent(updated)
        setEvents(prev => prev.map(e => e.id === updated.id ? updated : e))
    }

    // Remove vendor from active event
    const removeVendorFromEvent = (vendorId: string) => {
        if (!activeEvent) return

        const updated = {
            ...activeEvent,
            selectedVendors: activeEvent.selectedVendors.filter(v => v.id !== vendorId),
            updatedAt: new Date()
        }
        setActiveEvent(updated)
        setEvents(prev => prev.map(e => e.id === updated.id ? updated : e))
    }

    // Update design notes
    const updateDesignNotes = (notes: string) => {
        if (!activeEvent) return

        const updated = {
            ...activeEvent,
            designNotes: notes,
            updatedAt: new Date()
        }
        setActiveEvent(updated)
        setEvents(prev => prev.map(e => e.id === updated.id ? updated : e))
    }

    // Send proposal (generate shareable token)
    const sendProposal = (): string => {
        if (!activeEvent) return ''

        const token = `proposal-${activeEvent.id}-v${activeEvent.proposalVersion}`
        const updated = {
            ...activeEvent,
            status: 'proposal_sent' as const,
            updatedAt: new Date()
        }
        setActiveEvent(updated)
        setEvents(prev => prev.map(e => e.id === updated.id ? updated : e))
        return token
    }

    // Lock proposal after approval
    const lockProposal = () => {
        if (!activeEvent) return

        const updated = {
            ...activeEvent,
            proposalLocked: true,
            status: 'approved' as const,
            updatedAt: new Date()
        }
        setActiveEvent(updated)
        setEvents(prev => prev.map(e => e.id === updated.id ? updated : e))
    }

    // Create new version (when changes needed after lock)
    const createNewVersion = () => {
        if (!activeEvent) return

        const updated = {
            ...activeEvent,
            proposalVersion: activeEvent.proposalVersion + 1,
            proposalLocked: false,
            status: 'designing' as const,
            updatedAt: new Date()
        }
        setActiveEvent(updated)
        setEvents(prev => prev.map(e => e.id === updated.id ? updated : e))
    }

    // Get event by ID
    const getEventById = (id: string): EventData | undefined => {
        return events.find(e => e.id === id)
    }

    return (
        <EventContext.Provider value={{
            activeEvent,
            setActiveEvent,
            events,
            createEventFromWizard,
            addVendorToEvent,
            removeVendorFromEvent,
            updateDesignNotes,
            sendProposal,
            lockProposal,
            createNewVersion,
            getEventById
        }}>
            {children}
        </EventContext.Provider>
    )
}

export function useEventContext() {
    const context = useContext(EventContext)
    if (!context) {
        throw new Error('useEventContext must be used within EventProvider')
    }
    return context
}
