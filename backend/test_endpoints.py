import requests
import json
import time

BASE_URL = "http://localhost:5000/api"

def print_response(title, response):
    print(f"\n{'='*50}")
    print(f"--- {title}")
    print(f"{'='*50}")
    print(f"Status Code: {response.status_code}")
    try:
        print(json.dumps(response.json(), indent=2, ensure_ascii=False))
    except:
        print(response.text)
    print("\n")

def run_tests():
    print("Iniciando testes da API MonteAqui...\n")
    
    # 1. Health Check
    res = requests.get("http://localhost:5000/api/health")
    print_response("Health Check", res)

    # 2. Listar Pizzarias (Catálogo)
    res = requests.get(f"{BASE_URL}/catalog/pizzerias")
    print_response("Catálogo de Pizzarias (Mock)", res)

    # 3. Criar Pedido Válido (Construtor de Pizza)
    order_data = {
        "items": [
            {
                "type": "custom_pizza",
                "base_price": 25.0,
                "ingredients": [
                    {"name": "Mussarela", "unit_price": 5.0, "quantity": 1},
                    {"name": "Pepperoni", "unit_price": 8.0, "quantity": 2}
                ]
            },
            {
                "type": "drink",
                "name": "Coca-Cola 2L",
                "price": 12.0
            }
        ],
        "delivery_fee": 5.0,
        "discount": 0.0
    }
    res = requests.post(f"{BASE_URL}/orders/", json=order_data)
    print_response("Criar Pedido (Válido)", res)

    # 4. Criar Pedido Inválido (Mais de 30 itens)
    invalid_order_data = {
        "items": [
            {
                "type": "custom_pizza",
                "base_price": 25.0,
                "ingredients": [{"name": f"Ingrediente {i}", "unit_price": 1.0, "quantity": 1} for i in range(35)]
            }
        ]
    }
    res = requests.post(f"{BASE_URL}/orders/", json=invalid_order_data)
    print_response("Criar Pedido Inválido (Mais de 30 itens)", res)

if __name__ == "__main__":
    run_tests()
