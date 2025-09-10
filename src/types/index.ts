export interface Property {
  id: string;
  title: string;
  city: string;
  state: string;
  rent: number;
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  description: string;
  amenities: string[];
  available: boolean;
}
 
export interface Application {
  id: string;
  name: string;
  email: string;
  phone: string;
  income: number;
  move_in_date: string;
  property_id: string;
  notes?: string;
  created_at: string;
  property?: Property;
}
 
export interface SearchFilters {
  city: string;
  minRent: number;
  maxRent: number;
  beds: number;
  baths: number;
  keyword?: string;
}
 
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  role?: 'user' | 'owner';
}
 