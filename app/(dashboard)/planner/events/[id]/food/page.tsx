import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { UtensilsCrossed, Star, IndianRupee, CheckCircle2, AlertCircle, Users } from 'lucide-react'
import Link from 'next/link'

// Mock caterer data
const MOCK_CATERERS = [
    { id: 'c1', name: 'Spice Symphony Caterers', rating: 4.9, reviews: 210, price: 850, tags: ['Live Counters', 'Jain Options'], selected: true },
    { id: 'c2', name: 'Delight Foods', rating: 4.6, reviews: 150, price: 600, tags: ['Box Meals', 'Corporate'], selected: false },
    { id: 'c3', name: 'Royal Feast', rating: 4.8, reviews: 180, price: 1200, tags: ['Premium', 'Rajasthani'], selected: false },
]

const CLIENT_FOOD_PREFS = {
    dietary: ['Veg', 'Non-Veg', 'Jain'],
    cuisines: ['North Indian', 'Rajasthani', 'Continental'],
    servingStyle: 'Buffet',
    budgetLevel: 'Premium',
    guestCount: 350,
}

export default async function FoodPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const selectedCaterer = MOCK_CATERERS.find(c => c.selected)

    return (
        <div className="space-y-6">
            {/* Client Requirements Summary */}
            <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
                <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center gap-2 text-amber-800">
                        <UtensilsCrossed className="w-5 h-5" /> Client's Food Requirements
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-4 gap-4">
                        <div>
                            <span className="text-xs text-amber-600 uppercase">Dietary</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                                {CLIENT_FOOD_PREFS.dietary.map(d => (
                                    <Badge key={d} className="bg-amber-100 text-amber-700">{d}</Badge>
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs text-amber-600 uppercase">Cuisines</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                                {CLIENT_FOOD_PREFS.cuisines.map(c => (
                                    <Badge key={c} variant="outline" className="text-amber-700 border-amber-300">{c}</Badge>
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs text-amber-600 uppercase">Serving Style</span>
                            <p className="font-medium text-amber-800">{CLIENT_FOOD_PREFS.servingStyle}</p>
                        </div>
                        <div>
                            <span className="text-xs text-amber-600 uppercase">Budget Level</span>
                            <Badge className="bg-green-100 text-green-700">{CLIENT_FOOD_PREFS.budgetLevel}</Badge>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Selected Caterer */}
            {selectedCaterer && (
                <Card className="border-2 border-green-300 bg-green-50/50">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-lg flex items-center gap-2 text-green-800">
                                <CheckCircle2 className="w-5 h-5" /> Selected Caterer
                            </CardTitle>
                            <Badge className="bg-green-200 text-green-800">Confirmed</Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">{selectedCaterer.name}</h3>
                                <div className="flex items-center gap-3 mt-2">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                                        <span className="font-medium">{selectedCaterer.rating}</span>
                                        <span className="text-gray-500 text-sm">({selectedCaterer.reviews} reviews)</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-green-600">
                                        <IndianRupee className="w-4 h-4" />
                                        <span className="font-medium">{selectedCaterer.price}/plate</span>
                                    </div>
                                </div>
                                <div className="flex gap-1 mt-2">
                                    {selectedCaterer.tags.map(t => (
                                        <Badge key={t} variant="secondary">{t}</Badge>
                                    ))}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="flex items-center gap-2 text-gray-500 mb-2">
                                    <Users className="w-4 h-4" />
                                    <span>{CLIENT_FOOD_PREFS.guestCount} guests</span>
                                </div>
                                <p className="text-2xl font-bold text-green-600">
                                    ₹{((selectedCaterer.price * CLIENT_FOOD_PREFS.guestCount) / 100000).toFixed(1)}L
                                </p>
                                <p className="text-xs text-gray-500">Estimated total</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Caterer Options */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Caterer Options</CardTitle>
                        <Link href="/showroom/browse/catering">
                            <Button variant="outline" size="sm">Browse More</Button>
                        </Link>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-3">
                        {MOCK_CATERERS.map((caterer) => (
                            <div
                                key={caterer.id}
                                className={`p-4 rounded-xl border-2 flex items-center justify-between transition-all ${caterer.selected
                                        ? 'border-green-400 bg-green-50'
                                        : 'border-gray-200 hover:border-orange-300'
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                                        <UtensilsCrossed className="w-8 h-8 text-gray-300" />
                                    </div>
                                    <div>
                                        <h4 className="font-medium">{caterer.name}</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                                            <span className="text-sm">{caterer.rating}</span>
                                            <span className="text-xs text-gray-400">({caterer.reviews})</span>
                                        </div>
                                        <div className="flex gap-1 mt-1">
                                            {caterer.tags.map(t => (
                                                <Badge key={t} variant="outline" className="text-xs">{t}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-lg font-bold text-green-600">₹{caterer.price}/plate</div>
                                    <p className="text-xs text-gray-500 mb-2">
                                        ₹{((caterer.price * CLIENT_FOOD_PREFS.guestCount) / 100000).toFixed(1)}L total
                                    </p>
                                    {caterer.selected ? (
                                        <Badge className="bg-green-500">Selected</Badge>
                                    ) : (
                                        <Button size="sm" className="bg-orange-500 hover:bg-orange-600">Select</Button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Menu Planning */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-500" /> Menu Planning
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
                        <p className="text-amber-800">
                            📋 Menu planning will be available after caterer confirmation.
                            Work with the selected caterer to finalize the menu based on client preferences.
                        </p>
                        <Button variant="outline" className="mt-3" disabled>
                            Plan Menu (Coming Soon)
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
