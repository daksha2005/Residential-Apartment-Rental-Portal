from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import Unit, User
from app import db

units_bp = Blueprint('units', __name__)


@units_bp.route('/', methods=['GET'])
def get_units():
    tower_id = request.args.get('tower_id')
    status = request.args.get('status')
    bedrooms = request.args.get('bedrooms')
    min_rent = request.args.get('min_rent')
    max_rent = request.args.get('max_rent')
    furnished = request.args.get('furnished')

    query = Unit.query

    if tower_id:
        query = query.filter_by(tower_id=tower_id)
    if status:
        query = query.filter_by(status=status)
    if bedrooms:
        query = query.filter_by(bedrooms=int(bedrooms))
    if min_rent:
        query = query.filter(Unit.monthly_rent >= float(min_rent))
    if max_rent:
        query = query.filter(Unit.monthly_rent <= float(max_rent))
    if furnished is not None:
        query = query.filter_by(furnished=furnished.lower() == 'true')

    units = query.all()
    return jsonify([u.to_dict() for u in units]), 200


@units_bp.route('/<unit_id>', methods=['GET'])
def get_unit(unit_id):
    unit = Unit.query.get_or_404(unit_id)
    return jsonify(unit.to_dict()), 200


@units_bp.route('/', methods=['POST'])
@jwt_required()
def create_unit():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    data = request.get_json()
    unit = Unit(
        tower_id=data['tower_id'],
        unit_number=data['unit_number'],
        floor=data['floor'],
        bedrooms=data['bedrooms'],
        bathrooms=data['bathrooms'],
        area_sqft=data['area_sqft'],
        monthly_rent=data['monthly_rent'],
        status=data.get('status', 'available'),
        furnished=data.get('furnished', False),
        description=data.get('description'),
        image_url=data.get('image_url')
    )
    db.session.add(unit)
    db.session.commit()
    return jsonify(unit.to_dict()), 201


@units_bp.route('/<unit_id>', methods=['PUT'])
@jwt_required()
def update_unit(unit_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    unit = Unit.query.get_or_404(unit_id)
    data = request.get_json()

    for field in ['unit_number', 'floor', 'bedrooms', 'bathrooms', 'area_sqft',
                  'monthly_rent', 'status', 'furnished', 'description', 'image_url']:
        if field in data:
            setattr(unit, field, data[field])

    db.session.commit()
    return jsonify(unit.to_dict()), 200


@units_bp.route('/<unit_id>', methods=['DELETE'])
@jwt_required()
def delete_unit(unit_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    unit = Unit.query.get_or_404(unit_id)
    db.session.delete(unit)
    db.session.commit()
    return jsonify({'message': 'Unit deleted'}), 200
