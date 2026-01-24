import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    Camera, Music, Sparkles, Brush, Hand, Mic, Car,
    CheckCircle2, Circle, Star, IndianRupee
} from 'lucide-react'
import Link from 'next/link'

// Mock vendor categories and assignments
const VENDOR_CATEGORIES = [
    {
        id: 'photography',
        name: 'Photography & Video',
        icon: Camera,
        color: 'blue',
        vendor: { name: 'Capture Studios', rating: 4.8, price: 150000, selected: true },
    },
    {
        id: 'entertainment',
        name: 'Music & Entertainment',
        icon: Music,
        color: 'purple',
        vendor: { name: 'DJ Rhythm', rating: 4.6, price: 50000, selected: true },
    },
    {
        id: 'decor',
        name: 'Decor & Design',
        icon: Sparkles,
        color: 'pink',
        vendor: null, // Not selected yet
    },
    {
        id: 'makeup',
        name: 'Makeup & Hair',
        icon: Brush,
        color: 'rose',
        vendor: { name: 'Glamour Studio', rating: 4.9, price: 35000, selected: true },
    },
    {
        id: 'mehendi',
        name: 'Mehendi Artist',
        icon: Hand,
        color: 'amber',
        vendor: null, // Not selected yet
    },
    {
        id: 'anchor',
        name: 'Anchor / Host',
        icon: Mic,
        color: 'green',
        vendor: null, // Not selected yet
    },
    {
        id: 'transport',
        name: 'Guest Transport',
        icon: Car,
        color: 'indigo',
        vendor: { name: 'Royal Wheels', rating: 4.5, price: 80000, selected: true },
    },
]

const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; badge: string }> = {
        blue: { bg: 'bg-blue-50', text: 'text-blue-600', badge: 'bg-blue-100 text-blue-700' },
        purple: { bg: 'bg-purple-50', text: 'text-purple-600', badge: 'bg-purple-100 text-purple-700' },
        pink: { bg: 'bg-pink-50', text: 'text-pink-600', badge: 'bg-pink-100 text-pink-700' },
        rose: { bg: 'bg-rose-50', text: 'text-rose-600', badge: 'bg-rose-100 text-rose-700' },
        amber: { bg: 'bg-amber-50', text: 'text-amber-600', badge: 'bg-amber-100 text-amber-700' },
        green: { bg: 'bg-green-50', text: 'text-green-600', badge: 'bg-green-100 text-green-700' },
        indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', badge: 'bg-indigo-100 text-indigo-700' },
    }
    return colors[color] || colors.blue
}

export default async function ServicesPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params

    const selectedCount = VENDOR_CATEGORIES.filter(c => c.vendor?.selected).length
    const totalBudget = VENDOR_CATEGORIES.reduce((sum, c) => sum + (c.vendor?.price || 0), 0)

    return (
        <div className="space-y-6">
            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-green-700">{selectedCount}/{VENDOR_CATEGORIES.length}</p>
                            <p className="text-sm text-green-600">Vendors Assigned</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200">
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                            <IndianRupee className="w-6 h-6 text-orange-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-orange-700">₹{(totalBudget / 100000).toFixed(1)}L</p>
                            <p className="text-sm text-orange-600">Services Budget</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
                    <CardContent className="p-4 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                            <Sparkles className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-purple-700">{VENDOR_CATEGORIES.length - selectedCount}</p>
                            <p className="text-sm text-purple-600">Pending Selection</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Vendor Grid */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Vendor Assignments</CardTitle>
                        <Link href="/showroom">
                            <Button variant="outline" size="sm">Browse Showroom</Button>
                        </Link>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                        {VENDOR_CATEGORIES.map((category) => {
                            const Icon = category.icon
                            const colors = getColorClasses(category.color)

                            return (
                                <div
                                    key={category.id}
                                    className={`p-4 rounded-xl border-2 transition-all ${category.vendor?.selected
                                            ? 'border-green-300 bg-green-50/50'
                                            : 'border-gray-200 hover:border-orange-300'
                                        }`}
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
                                                <Icon className={`w-5 h-5 ${colors.text}`} />
                                            </div>
                                            <div>
                                                <h4 className="font-medium">{category.name}</h4>
                                                {category.vendor ? (
                                                    <>
                                                        <p className="text-sm text-gray-600">{category.vendor.name}</p>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                                            <span className="text-xs">{category.vendor.rating}</span>
                                                            <span className="text-xs text-green-600 font-medium">
                                                                ₹{(category.vendor.price / 1000).toFixed(0)}K
                                                            </span>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <p className="text-sm text-gray-400">Not selected</p>
                                                )}
                                            </div>
                                        </div>
                                        <div>
                                            {category.vendor?.selected ? (
                                                <Badge className="bg-green-100 text-green-700">
                                                    <CheckCircle2 className="w-3 h-3 mr-1" /> Assigned
                                                </Badge>
                                            ) : (
                                                <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                                                    Select
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span>Vendor Assigned</span>
                </div>
                <div className="flex items-center gap-2">
                    <Circle className="w-4 h-4 text-gray-300" />
                    <span>Pending Selection</span>
                </div>
            </div>
        </div>
    )
}
