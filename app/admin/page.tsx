'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    Users, Building2, Calendar, TrendingUp,
    DollarSign, ArrowUpRight, ArrowDownRight, Clock,
    CheckCircle2, AlertTriangle, Eye
} from 'lucide-react'

// Mock platform stats
const PLATFORM_STATS = {
    totalPlanners: 24,
    totalVendors: 156,
    activeEvents: 89,
    monthlyRevenue: 1250000,
    plannerGrowth: 12,
    vendorGrowth: 8,
    eventGrowth: 15,
    revenueGrowth: 22
}

const RECENT_ACTIVITIES = [
    { id: 1, type: 'planner_signup', name: 'EventCraft Studio', time: '2 hours ago', status: 'pending' },
    { id: 2, type: 'vendor_signup', name: 'Royal Decorators', time: '3 hours ago', status: 'approved' },
    { id: 3, type: 'event_created', name: 'Sharma Wedding', time: '5 hours ago', planner: 'Dream Events' },
    { id: 4, type: 'payout_request', name: 'Capture Studios', amount: 45000, time: '6 hours ago', status: 'pending' },
    { id: 5, type: 'vendor_signup', name: 'Melody Band', time: '8 hours ago', status: 'pending' },
]

const TOP_PLANNERS = [
    { id: 1, name: 'Dream Events Co.', events: 45, revenue: 5600000 },
    { id: 2, name: 'EventCraft Studio', events: 38, revenue: 4200000 },
    { id: 3, name: 'Celebrations Plus', events: 32, revenue: 3800000 },
    { id: 4, name: 'Royal Occasions', events: 28, revenue: 3200000 },
]

export default function AdminDashboard() {
    const formatCurrency = (amount: number) => {
        if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`
        if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
        return `₹${amount.toLocaleString()}`
    }

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-500">Platform overview and management</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-4 gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-blue-600 font-medium">Total Planners</p>
                                <p className="text-3xl font-bold text-blue-700 mt-1">{PLATFORM_STATS.totalPlanners}</p>
                                <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                                    <ArrowUpRight className="w-4 h-4" />
                                    <span>+{PLATFORM_STATS.plannerGrowth}% this month</span>
                                </div>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
                                <Users className="w-7 h-7 text-blue-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-purple-600 font-medium">Total Vendors</p>
                                <p className="text-3xl font-bold text-purple-700 mt-1">{PLATFORM_STATS.totalVendors}</p>
                                <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                                    <ArrowUpRight className="w-4 h-4" />
                                    <span>+{PLATFORM_STATS.vendorGrowth}% this month</span>
                                </div>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center">
                                <Building2 className="w-7 h-7 text-purple-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-orange-600 font-medium">Active Events</p>
                                <p className="text-3xl font-bold text-orange-700 mt-1">{PLATFORM_STATS.activeEvents}</p>
                                <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                                    <ArrowUpRight className="w-4 h-4" />
                                    <span>+{PLATFORM_STATS.eventGrowth}% this month</span>
                                </div>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center">
                                <Calendar className="w-7 h-7 text-orange-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                    <CardContent className="p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-green-600 font-medium">Monthly Revenue</p>
                                <p className="text-3xl font-bold text-green-700 mt-1">{formatCurrency(PLATFORM_STATS.monthlyRevenue)}</p>
                                <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                                    <ArrowUpRight className="w-4 h-4" />
                                    <span>+{PLATFORM_STATS.revenueGrowth}% this month</span>
                                </div>
                            </div>
                            <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
                                <DollarSign className="w-7 h-7 text-green-600" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {/* Recent Activity */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">Recent Activity</CardTitle>
                            <Button variant="ghost" size="sm">View All</Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {RECENT_ACTIVITIES.map(activity => (
                            <div
                                key={activity.id}
                                className="flex items-center gap-4 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                            >
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.type === 'planner_signup' ? 'bg-blue-100' :
                                        activity.type === 'vendor_signup' ? 'bg-purple-100' :
                                            activity.type === 'event_created' ? 'bg-orange-100' :
                                                'bg-green-100'
                                    }`}>
                                    {activity.type === 'planner_signup' && <Users className="w-5 h-5 text-blue-600" />}
                                    {activity.type === 'vendor_signup' && <Building2 className="w-5 h-5 text-purple-600" />}
                                    {activity.type === 'event_created' && <Calendar className="w-5 h-5 text-orange-600" />}
                                    {activity.type === 'payout_request' && <DollarSign className="w-5 h-5 text-green-600" />}
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-sm">{activity.name}</p>
                                    <p className="text-xs text-gray-500">
                                        {activity.type === 'planner_signup' && 'New planner signup'}
                                        {activity.type === 'vendor_signup' && 'New vendor signup'}
                                        {activity.type === 'event_created' && `Event by ${activity.planner}`}
                                        {activity.type === 'payout_request' && `Payout request: ₹${activity.amount?.toLocaleString()}`}
                                    </p>
                                </div>
                                <div className="text-right">
                                    {activity.status && (
                                        <Badge className={
                                            activity.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                                                'bg-green-100 text-green-700'
                                        }>
                                            {activity.status}
                                        </Badge>
                                    )}
                                    <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                {/* Top Planners */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">Top Planners</CardTitle>
                            <Button variant="ghost" size="sm">View All</Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {TOP_PLANNERS.map((planner, index) => (
                                <div
                                    key={planner.id}
                                    className="flex items-center gap-4"
                                >
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${index === 0 ? 'bg-amber-100 text-amber-700' :
                                            index === 1 ? 'bg-gray-200 text-gray-600' :
                                                index === 2 ? 'bg-orange-100 text-orange-700' :
                                                    'bg-gray-100 text-gray-500'
                                        }`}>
                                        {index + 1}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium">{planner.name}</p>
                                        <p className="text-sm text-gray-500">{planner.events} events</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-green-600">{formatCurrency(planner.revenue)}</p>
                                        <p className="text-xs text-gray-400">revenue</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-4 gap-4">
                        <Button variant="outline" className="h-20 flex-col gap-2">
                            <CheckCircle2 className="w-6 h-6 text-green-500" />
                            <span>Approve Signups</span>
                            <Badge className="bg-amber-100 text-amber-700">3 pending</Badge>
                        </Button>
                        <Button variant="outline" className="h-20 flex-col gap-2">
                            <DollarSign className="w-6 h-6 text-blue-500" />
                            <span>Process Payouts</span>
                            <Badge className="bg-amber-100 text-amber-700">5 pending</Badge>
                        </Button>
                        <Button variant="outline" className="h-20 flex-col gap-2">
                            <AlertTriangle className="w-6 h-6 text-red-500" />
                            <span>Review Reports</span>
                            <Badge className="bg-red-100 text-red-700">2 new</Badge>
                        </Button>
                        <Button variant="outline" className="h-20 flex-col gap-2">
                            <Eye className="w-6 h-6 text-purple-500" />
                            <span>View Analytics</span>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
