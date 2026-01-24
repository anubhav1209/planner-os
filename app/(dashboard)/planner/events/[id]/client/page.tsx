import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
    User, Phone, Mail, Calendar, Users, MapPin,
    UtensilsCrossed, Palette, Music, Camera, Sparkles, Heart
} from 'lucide-react'

// Mock client intake data (in production, this would come from database)
const MOCK_CLIENT_DATA = {
    clientName: 'Priya Sharma',
    phone: '+91 98765 43210',
    email: 'priya.sharma@email.com',
    source: 'Instagram',
    eventType: 'wedding',
    eventDate: '2025-03-15',
    eventEndDate: '2025-03-17',
    guestCount: 350,
    city: 'Jaipur',
    budget: 5000000,
    venueType: 'showroom',
    food: {
        dietary: ['veg', 'non-veg', 'jain'],
        cuisines: ['North Indian', 'Rajasthani', 'Continental'],
        servingStyle: 'buffet',
        budgetLevel: 'premium',
        specialRequests: 'Live chaat counter and pani puri station'
    },
    decor: {
        style: 'traditional',
        colorMood: 'warm',
        intensity: 'grand',
        flowers: ['marigold', 'roses'],
        lighting: 'fairy-lights',
        specialRequests: 'Floral swing (jhula) for photos'
    },
    entertainment: {
        type: 'dj',
        genres: ['bollywood', 'sufi'],
        soundLevel: 'moderate',
        performances: ['dhol'],
        specialRequests: 'Dhol during baraat'
    },
    photography: {
        package: 'premium',
        style: 'candid',
        drone: true,
        preWedding: true,
        album: 'premium',
        specialRequests: 'Pre-wedding shoot in Udaipur'
    },
    services: {
        makeup: true,
        mehendi: true,
        anchor: true,
        valet: true,
        pandit: true,
    },
    likedVendors: ['v1', 'v2', 'v3', 'd1', 'd2', 'p1'],
}

export default async function ClientIntakePage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const data = MOCK_CLIENT_DATA // Replace with actual database query

    return (
        <div className="space-y-6">
            {/* Client Info */}
            <Card className="bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200">
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2 text-orange-800">
                        <User className="w-5 h-5" /> Client Information
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-4 gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold text-lg">
                                {data.clientName.charAt(0)}
                            </div>
                            <div>
                                <p className="font-semibold text-gray-900">{data.clientName}</p>
                                <p className="text-sm text-gray-500">Client</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">{data.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">{data.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Badge className="bg-orange-100 text-orange-700">via {data.source}</Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Event Summary */}
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-orange-500" /> Event Details
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Type</span>
                            <span className="font-medium capitalize">{data.eventType}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Dates</span>
                            <span className="font-medium">{data.eventDate} - {data.eventEndDate}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Guests</span>
                            <span className="font-medium">{data.guestCount}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">City</span>
                            <span className="font-medium">{data.city}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Budget</span>
                            <span className="font-medium text-green-600">₹{(data.budget / 100000).toFixed(1)}L</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Venue</span>
                            <Badge variant="outline">{data.venueType === 'showroom' ? 'Need help finding' : 'Has own venue'}</Badge>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <UtensilsCrossed className="w-5 h-5 text-amber-500" /> Food Preferences
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div>
                            <span className="text-gray-500 text-sm">Dietary</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                                {data.food.dietary.map(d => (
                                    <Badge key={d} variant="secondary" className="capitalize">{d}</Badge>
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-gray-500 text-sm">Cuisines</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                                {data.food.cuisines.map(c => (
                                    <Badge key={c} variant="outline">{c}</Badge>
                                ))}
                            </div>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Serving Style</span>
                            <span className="font-medium capitalize">{data.food.servingStyle}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Budget Level</span>
                            <Badge className="bg-green-100 text-green-700 capitalize">{data.food.budgetLevel}</Badge>
                        </div>
                        {data.food.specialRequests && (
                            <div className="bg-amber-50 p-2 rounded text-sm text-amber-800">
                                💬 {data.food.specialRequests}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Decor & Entertainment */}
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Palette className="w-5 h-5 text-pink-500" /> Decor & Theme
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Style</span>
                            <span className="font-medium capitalize">{data.decor.style}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Color Mood</span>
                            <span className="font-medium capitalize">{data.decor.colorMood}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Intensity</span>
                            <Badge className="bg-purple-100 text-purple-700 capitalize">{data.decor.intensity}</Badge>
                        </div>
                        <div>
                            <span className="text-gray-500 text-sm">Flowers</span>
                            <div className="flex gap-1 mt-1">
                                {data.decor.flowers.map(f => (
                                    <Badge key={f} variant="outline" className="capitalize">{f}</Badge>
                                ))}
                            </div>
                        </div>
                        {data.decor.specialRequests && (
                            <div className="bg-pink-50 p-2 rounded text-sm text-pink-800">
                                💬 {data.decor.specialRequests}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Music className="w-5 h-5 text-purple-500" /> Music & Entertainment
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Type</span>
                            <span className="font-medium uppercase">{data.entertainment.type}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 text-sm">Genres</span>
                            <div className="flex gap-1 mt-1">
                                {data.entertainment.genres.map(g => (
                                    <Badge key={g} variant="secondary" className="capitalize">{g}</Badge>
                                ))}
                            </div>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Sound Level</span>
                            <span className="font-medium capitalize">{data.entertainment.soundLevel}</span>
                        </div>
                        <div>
                            <span className="text-gray-500 text-sm">Special Performances</span>
                            <div className="flex gap-1 mt-1">
                                {data.entertainment.performances.map(p => (
                                    <Badge key={p} className="bg-purple-100 text-purple-700 capitalize">{p}</Badge>
                                ))}
                            </div>
                        </div>
                        {data.entertainment.specialRequests && (
                            <div className="bg-purple-50 p-2 rounded text-sm text-purple-800">
                                💬 {data.entertainment.specialRequests}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Photography & Services */}
            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Camera className="w-5 h-5 text-blue-500" /> Photography & Video
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Package</span>
                            <Badge className="bg-blue-100 text-blue-700 capitalize">{data.photography.package}</Badge>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Style</span>
                            <span className="font-medium capitalize">{data.photography.style}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Drone Coverage</span>
                            <span>{data.photography.drone ? '✅ Yes' : '❌ No'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Pre-Event Shoot</span>
                            <span>{data.photography.preWedding ? '✅ Yes' : '❌ No'}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Album</span>
                            <span className="font-medium capitalize">{data.photography.album}</span>
                        </div>
                        {data.photography.specialRequests && (
                            <div className="bg-blue-50 p-2 rounded text-sm text-blue-800">
                                💬 {data.photography.specialRequests}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-amber-500" /> Additional Services
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-2">
                            {Object.entries(data.services).map(([key, value]) => (
                                <div key={key} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                                    <span className={value ? 'text-green-500' : 'text-gray-300'}>{value ? '✅' : '❌'}</span>
                                    <span className="capitalize text-sm">{key}</span>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Liked Vendors */}
            <Card className="bg-gradient-to-r from-pink-50 to-rose-50 border-pink-200">
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2 text-pink-800">
                        <Heart className="w-5 h-5 fill-pink-500" /> Liked Vendors ({data.likedVendors.length})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {data.likedVendors.map((id, i) => (
                            <Badge key={id} variant="secondary" className="bg-white">
                                Vendor {id.toUpperCase()}
                            </Badge>
                        ))}
                    </div>
                    <p className="text-sm text-pink-600 mt-3">
                        💡 These vendors appealed to the client during intake. Consider them first.
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
