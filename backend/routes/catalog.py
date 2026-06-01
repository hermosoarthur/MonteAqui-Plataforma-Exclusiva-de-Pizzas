from flask import Blueprint, jsonify, request
from utils.db import supabase

catalog_bp = Blueprint('catalog', __name__)

@catalog_bp.route('/pizzerias', methods=['GET'])
def list_pizzerias():
    """
    Lista pizzarias disponíveis. Em um cenário real, filtraria pela 
    localização do usuário (latitude e longitude passados na query string)
    utilizando PostGIS no Supabase.
    """
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    
    # Mock return or actual db query
    if supabase:
        try:
            # Simplificação: listando todas ativas
            response = supabase.table('pizzerias').select('*').eq('is_active', True).execute()
            return jsonify({"pizzerias": response.data}), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500
            
    return jsonify({
        "pizzerias": [
            {"id": "1", "name": "Pizzaria Mock 1", "rating": 4.5},
            {"id": "2", "name": "Pizzaria Mock 2", "rating": 4.8}
        ]
    }), 200

@catalog_bp.route('/pizzerias/<pizzeria_id>/ingredients', methods=['GET'])
def get_ingredients(pizzeria_id):
    """
    Retorna o catálogo de ingredientes de uma pizzaria específica.
    """
    if supabase:
        try:
            response = supabase.table('ingredients').select('*').eq('pizzeria_id', pizzeria_id).eq('is_available', True).execute()
            return jsonify({"ingredients": response.data}), 200
        except Exception as e:
            return jsonify({"error": str(e)}), 500
            
    return jsonify({
        "ingredients": [
            {"id": "ing1", "name": "Mussarela", "category": "cheese", "unit_price": 5.0},
            {"id": "ing2", "name": "Pepperoni", "category": "meat", "unit_price": 8.0}
        ]
    }), 200
