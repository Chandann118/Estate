export type PropertyType = 'land' | 'home' | 'apartment' | 'commercial';
export type Status = 'for_sale' | 'for_rent' | 'sold';
export interface Property {
  id: string; slug: string; title: string; type: PropertyType; status: Status;
  price: number; currency: string;
  location: { address: string; city: string; state: string };
  lat: number; lng: number; area: number; bedrooms: number; bathrooms: number; year: number;
  description: string; amenities: string[]; images: string[]; featured: boolean;
  agent: { name: string; phone: string }; createdAt: string;
}
export interface Testimonial { id: string; name: string; role: string; quote: string; rating: number }
