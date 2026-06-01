def calculate_pizza_price(ingredients, base_price=0):
    if len(ingredients) > 30:
        raise ValueError("A pizza pode ter no máximo 30 ingredientes.")
    
    total = base_price
    for item in ingredients:
        total += (item.get('unit_price', 0) * item.get('quantity', 1))
    
    return total

def calculate_order_total(items, delivery_fee=0, discount=0):
    subtotal = sum(item.get('price', 0) for item in items)
    return max(0, subtotal + delivery_fee - discount)
