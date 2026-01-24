export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'REVIEW' | 'DONE'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'

export interface Task {
    id: string
    eventId: string
    eventName: string // Denormalized for display
    title: string
    description?: string
    status: TaskStatus
    priority: TaskPriority
    dueDate?: string
    assignee?: string // "Planner", "Client", or specific vendor name
    assigneeType?: 'planner' | 'client' | 'vendor' // To differentiate assignee types
    vendorId?: string // If assigned to a vendor
    tags?: string[]
}

export interface TaskColumn {
    id: TaskStatus
    title: string
    tasks: Task[]
}

// Mock Data for Initial State - Now with Vendor Assignments
export const MOCK_TASKS: Task[] = [
    {
        id: 't-1',
        eventId: 'e1',
        eventName: 'Mehta Sangeet Night',
        title: 'Confirm final menu with caterer',
        description: 'Get final approval on menu and confirm headcount',
        status: 'TODO',
        priority: 'URGENT',
        dueDate: '2025-01-10',
        assignee: 'Royal Caterers',
        assigneeType: 'vendor',
        vendorId: 'v4',
        tags: ['Catering', 'Confirmation']
    },
    {
        id: 't-2',
        eventId: 'e1',
        eventName: 'Mehta Sangeet Night',
        title: 'Sound check at venue',
        description: 'Test all audio equipment before event day',
        status: 'IN_PROGRESS',
        priority: 'HIGH',
        dueDate: '2025-01-14',
        assignee: 'DJ Aman',
        assigneeType: 'vendor',
        vendorId: 'v3',
        tags: ['Entertainment', 'Setup']
    },
    {
        id: 't-3',
        eventId: 'e1',
        eventName: 'Mehta Sangeet Night',
        title: 'Finalize guest list',
        status: 'DONE',
        priority: 'HIGH',
        dueDate: '2025-01-05',
        assignee: 'Priya Mehta',
        assigneeType: 'client',
        tags: ['Guest Management']
    },
    {
        id: 't-4',
        eventId: 'e1',
        eventName: 'Mehta Sangeet Night',
        title: 'Floral installation',
        description: 'Stage decor, entrance arch, and table centerpieces',
        status: 'TODO',
        priority: 'HIGH',
        dueDate: '2025-01-15',
        assignee: 'Bloom Florals',
        assigneeType: 'vendor',
        vendorId: 'v2',
        tags: ['Decor', 'Setup']
    },
    {
        id: 't-5',
        eventId: 'e2',
        eventName: 'Sharma Anniversary',
        title: 'Book Photographer',
        description: 'Need to shortlist 3 candidates',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        dueDate: '2025-01-18',
        assignee: 'Planner',
        assigneeType: 'planner',
        tags: ['Photography', 'Booking']
    },
    {
        id: 't-6',
        eventId: 'e2',
        eventName: 'Sharma Anniversary',
        title: 'Venue inspection',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: '2025-01-16',
        assignee: 'Planner',
        assigneeType: 'planner',
        tags: ['Venue']
    },
    {
        id: 't-7',
        eventId: 'e3',
        eventName: 'Kapoor Wedding',
        title: 'Send photographer brief',
        description: 'Share shot list and timeline',
        status: 'REVIEW',
        priority: 'HIGH',
        dueDate: '2025-02-01',
        assignee: 'Click Studios',
        assigneeType: 'vendor',
        vendorId: 'v5',
        tags: ['Photography', 'Planning']
    },
    {
        id: 't-8',
        eventId: 'e3',
        eventName: 'Kapoor Wedding',
        title: 'Confirm guest transportation',
        status: 'TODO',
        priority: 'MEDIUM',
        dueDate: '2025-02-10',
        assignee: 'Planner',
        assigneeType: 'planner',
        tags: ['Logistics']
    }
]
