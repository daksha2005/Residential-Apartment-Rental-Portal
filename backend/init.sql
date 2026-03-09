-- ============================================
-- Residential Apartment Rental Portal Schema
-- ============================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    role VARCHAR(20) DEFAULT 'resident' CHECK (role IN ('admin', 'resident')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Towers Table
CREATE TABLE IF NOT EXISTS towers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    address TEXT NOT NULL,
    floors INTEGER NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Units (Flats) Table
CREATE TABLE IF NOT EXISTS units (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    tower_id UUID REFERENCES towers(id) ON DELETE CASCADE,
    unit_number VARCHAR(20) NOT NULL,
    floor INTEGER NOT NULL,
    bedrooms INTEGER NOT NULL,
    bathrooms NUMERIC(3,1) NOT NULL,
    area_sqft INTEGER NOT NULL,
    monthly_rent NUMERIC(10,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'occupied', 'maintenance', 'reserved')),
    furnished BOOLEAN DEFAULT false,
    description TEXT,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Amenities Table
CREATE TABLE IF NOT EXISTS amenities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    tower_id UUID REFERENCES towers(id) ON DELETE CASCADE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Bookings Table
CREATE TABLE IF NOT EXISTS bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    start_date DATE NOT NULL,
    end_date DATE,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'declined', 'cancelled', 'completed')),
    monthly_rent NUMERIC(10,2) NOT NULL,
    message TEXT,
    admin_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leases Table
CREATE TABLE IF NOT EXISTS leases (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
    unit_id UUID REFERENCES units(id) ON DELETE CASCADE,
    tenant_id UUID REFERENCES users(id) ON DELETE CASCADE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    monthly_rent NUMERIC(10,2) NOT NULL,
    security_deposit NUMERIC(10,2),
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'terminated')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments Table (mock)
CREATE TABLE IF NOT EXISTS payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    lease_id UUID REFERENCES leases(id) ON DELETE CASCADE,
    tenant_id UUID REFERENCES users(id) ON DELETE CASCADE,
    amount NUMERIC(10,2) NOT NULL,
    payment_date DATE NOT NULL,
    payment_type VARCHAR(20) DEFAULT 'rent' CHECK (payment_type IN ('rent', 'deposit', 'fee')),
    status VARCHAR(20) DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed')),
    transaction_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- Seed Data
-- ============================================

-- Admin User (password: Admin@123)
INSERT INTO users (email, password_hash, first_name, last_name, phone, role) VALUES
('admin@rentalportal.com', 'pbkdf2:sha256:600000$D7XfS5QjN0H5JQQR$714414f939b989bc0dcf8037b03245b1a61a83fd7fde3892b1c6ec5e7b2dfd03', 'Admin', 'User', '+1-555-0100', 'admin');

-- Demo Resident (password: User@123)
INSERT INTO users (email, password_hash, first_name, last_name, phone, role) VALUES
('john.doe@email.com', 'pbkdf2:sha256:600000$fOAHEvQXe4wqFrek$5e87a9dedb2f59322ba8485b40bf9c0921eb750cfce50f4df4200a0086da803c', 'John', 'Doe', '+1-555-0101', 'resident'),
('jane.smith@email.com', 'pbkdf2:sha256:600000$fOAHEvQXe4wqFrek$5e87a9dedb2f59322ba8485b40bf9c0921eb750cfce50f4df4200a0086da803c', 'Jane', 'Smith', '+1-555-0102', 'resident');

-- Towers
INSERT INTO towers (id, name, address, floors, description, image_url) VALUES
('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Skyline Tower A', '123 Skyline Blvd, Downtown', 25, 'Premium residential tower with panoramic city views and world-class amenities', '/assets/tower_a.png'),
('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'Garden View Tower B', '456 Garden Ave, Midtown', 18, 'Serene residential tower surrounded by lush gardens and green spaces', '/assets/tower_b.png'),
('c3d4e5f6-a7b8-9012-cdef-123456789012', 'Marina Tower C', '789 Marina Drive, Waterfront', 30, 'Luxury waterfront tower with stunning ocean views and premium facilities', '/assets/tower_c.png');

-- Amenities
INSERT INTO amenities (name, description, icon, tower_id) VALUES
('Swimming Pool', 'Olympic-size heated pool with lounging area', 'pool', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
('Fitness Center', 'State-of-the-art gym with modern equipment', 'fitness_center', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
('Parking Garage', 'Secure underground parking with 24/7 surveillance', 'local_parking', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
('Rooftop Terrace', 'Exclusive rooftop garden with BBQ facilities', 'deck', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
('Swimming Pool', 'Resort-style pool with garden views', 'pool', 'b2c3d4e5-f6a7-8901-bcde-f12345678901'),
('Fitness Center', 'Modern gym and yoga studio', 'fitness_center', 'b2c3d4e5-f6a7-8901-bcde-f12345678901'),
('Children''s Playground', 'Safe and fun outdoor play area', 'toys', 'b2c3d4e5-f6a7-8901-bcde-f12345678901'),
('Parking Garage', 'Covered parking with EV charging stations', 'local_parking', 'b2c3d4e5-f6a7-8901-bcde-f12345678901'),
('Marina Access', 'Private dock and boat storage', 'sailing', 'c3d4e5f6-a7b8-9012-cdef-123456789012'),
('Infinity Pool', 'Stunning infinity pool overlooking the ocean', 'pool', 'c3d4e5f6-a7b8-9012-cdef-123456789012'),
('Concierge', '24/7 concierge and valet service', 'room_service', 'c3d4e5f6-a7b8-9012-cdef-123456789012'),
('Parking Garage', 'Multi-level secure parking', 'local_parking', 'c3d4e5f6-a7b8-9012-cdef-123456789012');

-- Units for Tower A
INSERT INTO units (tower_id, unit_number, floor, bedrooms, bathrooms, area_sqft, monthly_rent, status, furnished, description) VALUES
('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-101', 1, 1, 1.0, 650, 1800.00, 'available', false, 'Cozy studio with modern finishes and city views'),
('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-201', 2, 2, 2.0, 1100, 2800.00, 'available', true, 'Spacious 2BR with premium furnishings'),
('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-301', 3, 3, 2.0, 1500, 3600.00, 'occupied', false, 'Large 3BR corner unit with wraparound views'),
('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-401', 4, 2, 2.0, 1200, 3100.00, 'available', true, 'Luxury 2BR with designer interior'),
('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-501', 5, 1, 1.0, 700, 2000.00, 'maintenance', false, 'Modern 1BR currently under renovation'),
('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-601', 6, 3, 3.0, 2000, 5000.00, 'available', true, 'Penthouse-level 3BR with spectacular views');

-- Units for Tower B
INSERT INTO units (tower_id, unit_number, floor, bedrooms, bathrooms, area_sqft, monthly_rent, status, furnished, description) VALUES
('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'B-101', 1, 2, 1.0, 900, 2200.00, 'available', false, 'Garden-facing 2BR on ground floor'),
('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'B-201', 2, 1, 1.0, 600, 1600.00, 'available', false, 'Bright 1BR with garden views'),
('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'B-301', 3, 3, 2.0, 1400, 3400.00, 'occupied', true, 'Family 3BR with park views'),
('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'B-401', 4, 2, 2.0, 1050, 2600.00, 'available', false, 'Contemporary 2BR with open floor plan');

-- Units for Tower C
INSERT INTO units (tower_id, unit_number, floor, bedrooms, bathrooms, area_sqft, monthly_rent, status, furnished, description) VALUES
('c3d4e5f6-a7b8-9012-cdef-123456789012', 'C-101', 1, 2, 2.0, 1200, 3200.00, 'available', true, 'Marina view 2BR with premium finishings'),
('c3d4e5f6-a7b8-9012-cdef-123456789012', 'C-201', 2, 3, 2.0, 1600, 4200.00, 'available', true, 'Stunning 3BR with ocean panorama'),
('c3d4e5f6-a7b8-9012-cdef-123456789012', 'C-301', 3, 1, 1.0, 750, 2100.00, 'reserved', false, 'Elegant 1BR with marina access'),
('c3d4e5f6-a7b8-9012-cdef-123456789012', 'C-PH1', 30, 4, 3.0, 3500, 9500.00, 'available', true, 'Exclusive penthouse with private terrace and 360° views');
