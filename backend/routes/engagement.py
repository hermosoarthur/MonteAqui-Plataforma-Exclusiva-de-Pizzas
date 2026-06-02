from flask import Blueprint, jsonify, request
from utils.db import supabase

engagement_bp = Blueprint('engagement', __name__)

@engagement_bp.route('/coupons/<code>', methods=['GET'])
def validate_coupon(code):
    """
    Valida um cupom (ex: boas-vindas).
    """
    if supabase:
        response = supabase.table('coupons').select('*').eq('code', code).execute()
        if response.data:
            return jsonify({"valid": True, "coupon": response.data[0]}), 200
        return jsonify({"valid": False, "message": "Cupom inválido ou expirado"}), 404
        
    # Mock
    if code == "BEMVINDO":
        return jsonify({"valid": True, "discount_value": 15, "is_free_delivery": True}), 200
    return jsonify({"valid": False}), 404

@engagement_bp.route('/favorites', methods=['POST'])
def toggle_favorite():
    """
    Adiciona ou remove um favorito (pizzaria, endereço, pizza salva).
    """
    data = request.json
    # Logic to add/remove favorite in DB
    return jsonify({"message": "Favorito atualizado com sucesso", "data": data}), 200
