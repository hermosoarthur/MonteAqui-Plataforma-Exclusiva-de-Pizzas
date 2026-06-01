from flask import Blueprint, request, jsonify
from services.pricing import calculate_pizza_price, calculate_order_total
from services.logistics import generate_delivery_token
from utils.db import supabase

orders_bp = Blueprint('orders', __name__)

@orders_bp.route('/', methods=['POST'])
def create_order():
    """
    Endpoint para criar um pedido, validando os limites de ingredientes
    da pizza customizada e gerando o token de segurança da entrega.
    """
    data = request.json
    if not data:
        return jsonify({"error": "No data provided"}), 400
        
    items = data.get('items', [])
    processed_items = []
    
    for item in items:
        if item.get('type') == 'custom_pizza':
            try:
                # Valida limite de 30 itens internamente
                price = calculate_pizza_price(item.get('ingredients', []), base_price=item.get('base_price', 0))
                processed_items.append({'price': price, **item})
            except ValueError as e:
                return jsonify({"error": str(e)}), 400
        else:
            processed_items.append(item)
            
    delivery_fee = data.get('delivery_fee', 0)
    discount = data.get('discount', 0)
    total = calculate_order_total(processed_items, delivery_fee, discount)
    
    token = generate_delivery_token()
    
    # Aqui inseriríamos os dados no Supabase se estivesse configurado
    # if supabase:
    #     try:
    #         response = supabase.table('orders').insert({...}).execute()
    #     except Exception as e:
    #         return jsonify({"error": "Database error"}), 500
    
    return jsonify({
        "message": "Pedido criado com sucesso",
        "order": {
            "total_price": total,
            "delivery_token": token,
            "items": processed_items,
            "status": "pending"
        }
    }), 201
