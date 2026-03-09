from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import Amenity, User
from app import db

amenities_bp = Blueprint('amenities', __name__)


@amenities_bp.route('/', methods=['GET'])
def get_amenities():
    tower_id = request.args.get('tower_id')
    query = Amenity.query.filter_by(is_active=True)
    if tower_id:
        query = query.filter_by(tower_id=tower_id)
    amenities = query.all()
    return jsonify([a.to_dict() for a in amenities]), 200


@amenities_bp.route('/', methods=['POST'])
@jwt_required()
def create_amenity():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    data = request.get_json()
    amenity = Amenity(
        name=data['name'],
        description=data.get('description'),
        icon=data.get('icon'),
        tower_id=data['tower_id'],
        is_active=data.get('is_active', True)
    )
    db.session.add(amenity)
    db.session.commit()
    return jsonify(amenity.to_dict()), 201


@amenities_bp.route('/<amenity_id>', methods=['PUT'])
@jwt_required()
def update_amenity(amenity_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    amenity = Amenity.query.get_or_404(amenity_id)
    data = request.get_json()
    for field in ['name', 'description', 'icon', 'is_active']:
        if field in data:
            setattr(amenity, field, data[field])
    db.session.commit()
    return jsonify(amenity.to_dict()), 200


@amenities_bp.route('/<amenity_id>', methods=['DELETE'])
@jwt_required()
def delete_amenity(amenity_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    amenity = Amenity.query.get_or_404(amenity_id)
    db.session.delete(amenity)
    db.session.commit()
    return jsonify({'message': 'Amenity deleted'}), 200
