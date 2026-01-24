'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { EventWorkspaceLayout } from '@/components/events/event-workspace-layout'
import { formatDate } from '@/lib/utils/format'
import { eventRepository } from '@/lib/repositories/event-repository'
import type { Event } from '@/types/domain'
import { Loader2 } from 'lucide-react'

export default function EventLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const params = useParams()
    const router = useRouter()
    const id = params.id as string

    const [event, setEvent] = useState<Event | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadEvent = async () => {
            const eventData = await eventRepository.findById(id)
            if (!eventData) {
                router.push('/planner/events')
                return
            }
            setEvent(eventData)
            setLoading(false)
        }
        loadEvent()
    }, [id, router])

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            </div>
        )
    }

    if (!event) {
        return null
    }

    return (
        <EventWorkspaceLayout
            eventId={event.id}
            eventName={event.name || 'Untitled Event'}
            eventDate={formatDate(event.date)}
            eventType={event.type || 'event'}
        >
            {children}
        </EventWorkspaceLayout>
    )
}

