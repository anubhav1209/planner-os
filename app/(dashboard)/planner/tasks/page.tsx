'use client'

import { useState } from 'react'
import { KanbanBoard } from "@/components/tasks/kanban-board"
import { MOCK_TASKS, Task } from "@/lib/types/task"
import { Button } from "@/components/ui/button"
import { Plus, Filter, Sparkles } from "lucide-react"

export default function TasksPage() {
    const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS)
    const [isGenerating, setIsGenerating] = useState(false)

    const handleAutoGenerate = () => {
        alert("Auto-Plan AI is coming soon in v2!")
    }

    const handleTaskMove = (taskId: string, newStatus: any) => {
        setTasks(prev => prev.map(task =>
            task.id === taskId ? { ...task, status: newStatus } : task
        ))
    }

    return (
        <div className="h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Task Board</h1>
                    <p className="text-gray-500">Manage tasks across all your events</p>
                </div>
                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        className="gap-2 border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 hover:text-indigo-800 transition-colors"
                        onClick={handleAutoGenerate}
                        disabled={isGenerating}
                    >
                        <Sparkles className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                        {isGenerating ? 'AI Generating...' : 'Auto-Plan Event'}
                    </Button>

                    <Button variant="outline" className="gap-2">
                        <Filter className="w-4 h-4" />
                        Filter
                    </Button>
                    <Button className="gap-2 bg-indigo-600 hover:bg-indigo-700">
                        <Plus className="w-4 h-4" />
                        New Task
                    </Button>
                </div>
            </div>

            {/* Board */}
            <KanbanBoard tasks={tasks} onTaskMove={handleTaskMove} />
        </div>
    )
}
