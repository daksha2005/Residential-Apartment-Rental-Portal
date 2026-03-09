from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import Booking, Unit, User, Lease, Payment, Tower
from app import db
from datetime import date, datetime
import uuid

admin_bp = Blueprint('admin', __name__)


def require_admin():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return None, jsonify({'error': 'Admin access required'}), 403
    return user, None, None


@admin_bp.route('/bookings/<booking_id>/approve', methods=['PUT'])
@jwt_required()
def approve_booking(booking_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    booking = Booking.query.get_or_404(booking_id)
    if booking.status != 'pending':
        return jsonify({'error': 'Only pending bookings can be approved'}), 400

    data = request.get_json() or {}
    booking.status = 'approved'
    booking.admin_notes = data.get('admin_notes', '')

    # Update unit status to reserved
    unit = Unit.query.get(booking.unit_id)
    if unit:
        unit.status = 'occupied'

    # Create lease
    end_date = booking.end_date or date(booking.start_date.year + 1, booking.start_date.month, booking.start_date.day)
    lease = Lease(
        id=str(uuid.uuid4()),
        booking_id=booking.id,
        unit_id=booking.unit_id,
        tenant_id=booking.user_id,
        start_date=booking.start_date,
        end_date=end_date,
        monthly_rent=booking.monthly_rent,
        security_deposit=booking.monthly_rent * 2,
        status='active'
    )
    db.session.add(lease)

    # Create mock payment records
    payment = Payment(
        id=str(uuid.uuid4()),
        lease_id=lease.id,
        tenant_id=booking.user_id,
        amount=booking.monthly_rent * 2,
        payment_date=date.today(),
        payment_type='deposit',
        status='completed',
        transaction_id=f'TXN-{uuid.uuid4().hex[:8].upper()}'
    )
    db.session.add(payment)
    db.session.commit()

    return jsonify(booking.to_dict()), 200


@admin_bp.route('/bookings/<booking_id>/decline', methods=['PUT'])
@jwt_required()
def decline_booking(booking_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    booking = Booking.query.get_or_404(booking_id)
    if booking.status != 'pending':
        return jsonify({'error': 'Only pending bookings can be declined'}), 400

    data = request.get_json() or {}
    booking.status = 'declined'
    booking.admin_notes = data.get('admin_notes', '')
    db.session.commit()

    return jsonify(booking.to_dict()), 200


@admin_bp.route('/dashboard', methods=['GET'])
@jwt_required()
def dashboard():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    # Get all users with their tower associations
    users = User.query.filter_by(role='resident').all()
    total_tenants = len(users)
    
    # Get tower statistics
    total_towers = Tower.query.count()
    
    # Get unit statistics
    total_units = Unit.query.count()
    available_units = Unit.query.filter_by(status='available').count()
    occupied_units = Unit.query.filter_by(status='occupied').count()
    maintenance_units = Unit.query.filter_by(status='maintenance').count()
    
    # Get booking statistics
    pending_bookings = Booking.query.filter_by(status='pending').count()
    total_bookings = Booking.query.count()
    
    # Get lease statistics
    active_leases = Lease.query.filter_by(status='active').all()
    monthly_revenue = sum(float(l.monthly_rent) for l in active_leases)
    
    # Get payment statistics
    payments = Payment.query.filter_by(status='completed').all()
    total_revenue = sum(float(p.amount) for p in payments)
    
    # Get recent bookings with user info
    recent_bookings = Booking.query.order_by(Booking.created_at.desc()).limit(5).all()

    occupancy_rate = round((occupied_units / total_units * 100) if total_units > 0 else 0, 1)

    return jsonify({
        'stats': {
            'total_units': total_units,
            'available_units': available_units,
            'occupied_units': occupied_units,
            'maintenance_units': maintenance_units,
            'occupancy_rate': occupancy_rate,
            'total_towers': total_towers,
            'total_tenants': total_tenants,
            'pending_bookings': pending_bookings,
            'total_bookings': total_bookings,
            'monthly_revenue': monthly_revenue,
            'total_revenue': total_revenue
        },
        'recent_bookings': [b.to_dict() for b in recent_bookings]
    }), 200


@admin_bp.route('/bookings', methods=['GET'])
@jwt_required()
def get_admin_bookings():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    status = request.args.get('status')
    query = Booking.query
    if status:
        query = query.filter_by(status=status)
    bookings = query.order_by(Booking.created_at.desc()).all()
    return jsonify([b.to_dict() for b in bookings]), 200


@admin_bp.route('/tenants', methods=['GET'])
@jwt_required()
def get_tenants():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    tenants = User.query.filter_by(role='resident').all()
    return jsonify([t.to_dict() for t in tenants]), 200


@admin_bp.route('/tenants/<tenant_id>', methods=['PUT'])
@jwt_required()
def update_tenant(tenant_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    tenant = User.query.get_or_404(tenant_id)
    data = request.get_json()

    if 'is_active' in data:
        tenant.is_active = data['is_active']
    db.session.commit()
    return jsonify(tenant.to_dict()), 200


@admin_bp.route('/payments', methods=['GET'])
@jwt_required()
def get_payments():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    payments = Payment.query.order_by(Payment.created_at.desc()).all()
    return jsonify([p.to_dict() for p in payments]), 200


@admin_bp.route('/leases', methods=['GET'])
@jwt_required()
def get_leases():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    leases = Lease.query.order_by(Lease.created_at.desc()).all()
    return jsonify([l.to_dict() for l in leases]), 200
