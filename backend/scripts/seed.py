#!/usr/bin/env python3
"""
Database seeder - run after Flask app initializes to create demo users with proper password hashes.
This is called on first startup via docker-compose.
"""
import os
import sys
import time

# Add parent dir
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# Wait for DB
time.sleep(2)

from app import create_app, db
from models import User, Tower, Unit, Amenity

app = create_app()

with app.app_context():
    db.create_all()

    # Create admin if not exists
    if not User.query.filter_by(email='admin@rentalportal.com').first():
        admin = User(email='admin@rentalportal.com', first_name='Admin', last_name='User',
                     phone='+1-555-0100', role='admin')
        admin.set_password('Admin@123')
        db.session.add(admin)

    if not User.query.filter_by(email='john.doe@email.com').first():
        john = User(email='john.doe@email.com', first_name='John', last_name='Doe',
                    phone='+1-555-0101', role='resident')
        john.set_password('User@123')
        db.session.add(john)

    if not User.query.filter_by(email='jane.smith@email.com').first():
        jane = User(email='jane.smith@email.com', first_name='Jane', last_name='Smith',
                    phone='+1-555-0102', role='resident')
        jane.set_password('User@123')
        db.session.add(jane)

    db.session.commit()
    print("✅ Demo users seeded successfully")

    # Seed towers if empty
    if Tower.query.count() == 0:
        towers_data = [
            ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'Skyline Tower A',
             '123 Skyline Blvd, Downtown', 25,
             'Premium residential tower with panoramic city views and world-class amenities'),
            ('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'Garden View Tower B',
             '456 Garden Ave, Midtown', 18,
             'Serene residential tower surrounded by lush gardens and green spaces'),
            ('c3d4e5f6-a7b8-9012-cdef-123456789012', 'Marina Tower C',
             '789 Marina Drive, Waterfront', 30,
             'Luxury waterfront tower with stunning ocean views and premium facilities'),
        ]
        for tid, name, address, floors, desc in towers_data:
            tower = Tower(id=tid, name=name, address=address, floors=floors, description=desc)
            db.session.add(tower)
        db.session.commit()
        print("✅ Towers seeded")

    # Seed amenities if empty
    if Amenity.query.count() == 0:
        amenities_data = [
            ('Swimming Pool', 'Olympic-size heated pool', 'pool', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
            ('Fitness Center', 'State-of-the-art gym', 'fitness_center', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
            ('Parking Garage', 'Secure underground parking', 'local_parking', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
            ('Rooftop Terrace', 'Exclusive rooftop garden', 'deck', 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'),
            ('Swimming Pool', 'Resort-style pool with garden views', 'pool', 'b2c3d4e5-f6a7-8901-bcde-f12345678901'),
            ('Fitness Center', 'Modern gym and yoga studio', 'fitness_center', 'b2c3d4e5-f6a7-8901-bcde-f12345678901'),
            ('Parking Garage', 'Covered parking with EV charging', 'local_parking', 'b2c3d4e5-f6a7-8901-bcde-f12345678901'),
            ('Marina Access', 'Private dock and boat storage', 'sailing', 'c3d4e5f6-a7b8-9012-cdef-123456789012'),
            ('Infinity Pool', 'Stunning infinity pool overlooking the ocean', 'pool', 'c3d4e5f6-a7b8-9012-cdef-123456789012'),
            ('Concierge', '24/7 concierge service', 'room_service', 'c3d4e5f6-a7b8-9012-cdef-123456789012'),
            ('Parking Garage', 'Multi-level secure parking', 'local_parking', 'c3d4e5f6-a7b8-9012-cdef-123456789012'),
        ]
        for name, desc, icon, tower_id in amenities_data:
            a = Amenity(name=name, description=desc, icon=icon, tower_id=tower_id)
            db.session.add(a)
        db.session.commit()
        print("✅ Amenities seeded")

    # Seed units if empty
    if Unit.query.count() == 0:
        units_data = [
            # Tower A
            ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-101', 1, 1, 1.0, 650, 1800, 'available', False),
            ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-201', 2, 2, 2.0, 1100, 2800, 'available', True),
            ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-301', 3, 3, 2.0, 1500, 3600, 'occupied', False),
            ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-401', 4, 2, 2.0, 1200, 3100, 'available', True),
            ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-501', 5, 1, 1.0, 700, 2000, 'maintenance', False),
            ('a1b2c3d4-e5f6-7890-abcd-ef1234567890', 'A-601', 6, 3, 3.0, 2000, 5000, 'available', True),
            # Tower B
            ('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'B-101', 1, 2, 1.0, 900, 2200, 'available', False),
            ('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'B-201', 2, 1, 1.0, 600, 1600, 'available', False),
            ('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'B-301', 3, 3, 2.0, 1400, 3400, 'occupied', True),
            ('b2c3d4e5-f6a7-8901-bcde-f12345678901', 'B-401', 4, 2, 2.0, 1050, 2600, 'available', False),
            # Tower C
            ('c3d4e5f6-a7b8-9012-cdef-123456789012', 'C-101', 1, 2, 2.0, 1200, 3200, 'available', True),
            ('c3d4e5f6-a7b8-9012-cdef-123456789012', 'C-201', 2, 3, 2.0, 1600, 4200, 'available', True),
            ('c3d4e5f6-a7b8-9012-cdef-123456789012', 'C-301', 3, 1, 1.0, 750, 2100, 'reserved', False),
            ('c3d4e5f6-a7b8-9012-cdef-123456789012', 'C-PH1', 30, 4, 3.0, 3500, 9500, 'available', True),
        ]
        for tower_id, num, floor, beds, baths, area, rent, status, furnished in units_data:
            u = Unit(tower_id=tower_id, unit_number=num, floor=floor, bedrooms=beds,
                     bathrooms=baths, area_sqft=area, monthly_rent=rent,
                     status=status, furnished=furnished)
            db.session.add(u)
        db.session.commit()
        print("✅ Units seeded")

    print("🚀 Database initialization complete!")
