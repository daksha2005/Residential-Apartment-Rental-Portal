from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import Tower, User
from app import db

towers_bp = Blueprint('towers', __name__)


@towers_bp.route('/', methods=['GET'])
def get_towers():
    towers = Tower.query.all()
    return jsonify([t.to_dict() for t in towers]), 200


@towers_bp.route('/<tower_id>', methods=['GET'])
def get_tower(tower_id):
    tower = Tower.query.get_or_404(tower_id)
    return jsonify(tower.to_dict(include_units=True)), 200


@towers_bp.route('/', methods=['POST'])
@jwt_required()
def create_tower():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    data = request.get_json()
    tower = Tower(
        name=data['name'],
        address=data['address'],
        floors=data['floors'],
        description=data.get('description'),
        image_url=data.get('image_url')
    )
    db.session.add(tower)
    db.session.commit()
    return jsonify(tower.to_dict()), 201


@towers_bp.route('/<tower_id>', methods=['PUT'])
@jwt_required()
def update_tower(tower_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    tower = Tower.query.get_or_404(tower_id)
    data = request.get_json()

    for field in ['name', 'address', 'floors', 'description', 'image_url']:
        if field in data:
            setattr(tower, field, data[field])

    db.session.commit()
    return jsonify(tower.to_dict()), 200


@towers_bp.route('/<tower_id>', methods=['DELETE'])
@jwt_required()
def delete_tower(tower_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)
    if not user or user.role != 'admin':
        return jsonify({'error': 'Admin access required'}), 403

    tower = Tower.query.get_or_404(tower_id)
    db.session.delete(tower)
    db.session.commit()
    return jsonify({'message': 'Tower deleted'}), 200
