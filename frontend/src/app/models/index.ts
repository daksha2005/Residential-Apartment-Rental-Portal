export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  role: 'admin' | 'resident';
  is_active: boolean;
  created_at: string;
}

export interface Tower {
  id: string;
  name: string;
  address: string;
  floors: number;
  description?: string;
  image_url?: string;
  unit_count: number;
  available_units: number;
  amenities: Amenity[];
  units?: Unit[];
  created_at: string;
}

export interface Unit {
  id: string;
  tower_id: string;
  tower_name?: string;
  unit_number: string;
  floor: number;
  bedrooms: number;
  bathrooms: number;
  area_sqft: number;
  monthly_rent: number;
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  furnished: boolean;
  description?: string;
  image_url?: string;
  created_at: string;
}

export interface Amenity {
  id: string;
  name: string;
  description?: string;
  icon?: string;
  tower_id: string;
  is_active: boolean;
}

export interface Booking {
  id: string;
  unit_id: string;
  unit_number?: string;
  tower_name?: string;
  user_id: string;
  user_name?: string;
  user_email?: string;
  start_date: string;
  end_date?: string;
  status: 'pending' | 'approved' | 'declined' | 'cancelled' | 'completed';
  monthly_rent: number;
  message?: string;
  admin_notes?: string;
  created_at: string;
}

export interface Lease {
  id: string;
  booking_id?: string;
  unit_id: string;
  unit_number?: string;
  tower_name?: string;
  tenant_id: string;
  tenant_name?: string;
  start_date: string;
  end_date: string;
  monthly_rent: number;
  security_deposit?: number;
  status: 'active' | 'expired' | 'terminated';
  created_at: string;
}

export interface Payment {
  id: string;
  lease_id: string;
  tenant_id: string;
  tenant_name?: string;
  amount: number;
  payment_date: string;
  payment_type: 'rent' | 'deposit' | 'fee';
  status: 'pending' | 'completed' | 'failed';
  transaction_id?: string;
  created_at: string;
}

export interface DashboardStats {
  total_units: number;
  available_units: number;
  occupied_units: number;
  maintenance_units: number;
  occupancy_rate: number;
  total_towers: number;
  total_tenants: number;
  pending_bookings: number;
  total_bookings: number;
  monthly_revenue: number;
  total_revenue: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface UnitFilter {
  tower_id?: string;
  status?: string;
  bedrooms?: number;
  min_rent?: number;
  max_rent?: number;
  furnished?: boolean;
}
