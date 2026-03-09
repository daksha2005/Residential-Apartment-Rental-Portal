from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import Booking, Unit, User
from app import db
from datetime import date

bookings_bp = Blueprint('bookings', __name__)


@bookings_bp.route('/', methods=['GET'])
@jwt_required()
def get_bookings():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if user.role == 'admin':
        status = request.args.get('status')
        query = Booking.query
        if status:
            query = query.filter_by(status=status)
        bookings = query.order_by(Booking.created_at.desc()).all()
    else:
        bookings = Booking.query.filter_by(user_id=user_id).order_by(Booking.created_at.desc()).all()

    return jsonify([b.to_dict() for b in bookings]), 200


@bookings_bp.route('/<booking_id>', methods=['GET'])
@jwt_required()
def get_booking(booking_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    booking = Booking.query.get_or_404(booking_id)

    if user.role != 'admin' and booking.user_id != user_id:
        return jsonify({'error': 'Access denied'}), 403

    return jsonify(booking.to_dict()), 200


@bookings_bp.route('/', methods=['POST'])
@jwt_required()
def create_booking():
    user_id = get_jwt_identity()
    data = request.get_json()

    unit = Unit.query.get(data.get('unit_id'))
    if not unit:
        return jsonify({'error': 'Unit not found'}), 404
    if unit.status not in ['available']:
        return jsonify({'error': 'Unit is not available for booking'}), 400

    # Check for existing pending booking by same user for same unit
    existing = Booking.query.filter_by(
        unit_id=unit.id, user_id=user_id, status='pending'
    ).first()
    if existing:
        return jsonify({'error': 'You already have a pending booking for this unit'}), 409

    booking = Booking(
        unit_id=unit.id,
        user_id=user_id,
        start_date=date.fromisoformat(data['start_date']),
        end_date=date.fromisoformat(data['end_date']) if data.get('end_date') else None,
        monthly_rent=unit.monthly_rent,
        message=data.get('message'),
        status='pending'
    )
    db.session.add(booking)
    db.session.commit()
    return jsonify(booking.to_dict()), 201


@bookings_bp.route('/<booking_id>/cancel', methods=['PUT'])
@jwt_required()
def cancel_booking(booking_id):
    user_id = get_jwt_identity()
    booking = Booking.query.get_or_404(booking_id)

    if booking.user_id != user_id:
        return jsonify({'error': 'Access denied'}), 403
    if booking.status not in ['pending']:
        return jsonify({'error': 'Only pending bookings can be cancelled'}), 400

    booking.status = 'cancelled'
    db.session.commit()
    return jsonify(booking.to_dict()), 200
