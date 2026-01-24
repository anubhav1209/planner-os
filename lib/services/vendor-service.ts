import { MOCK_VENDORS } from "@/lib/mock-data/vendors";
import { Vendor, VendorCategory } from "@/lib/types/vendor";

export async function getVendorsByCategory(category: VendorCategory): Promise<Vendor[]> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return MOCK_VENDORS.filter(v => v.category === category);
}

export async function getAllVendors(): Promise<Vendor[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_VENDORS;
}

export async function getVendorById(id: string): Promise<Vendor | undefined> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return MOCK_VENDORS.find(v => v.id === id);
}

export async function getPopularVendors(): Promise<Vendor[]> {
    await new Promise(resolve => setTimeout(resolve, 600));
    // Return top rated vendors
    return MOCK_VENDORS.filter(v => v.rating >= 4.8);
}
