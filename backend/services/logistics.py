import math
import random
import string

def generate_delivery_token(length=6):
    """Gera um token alfanumérico para confirmação de entrega."""
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=length))

def calculate_distance(lat1, lon1, lat2, lon2):
    """Calcula a distância (Haversine) entre dois pontos em km."""
    lon1, lat1, lon2, lat2 = map(math.radians, [lon1, lat1, lon2, lat2])
    dlon = lon2 - lon1
    dlat = lat2 - lat1
    a = math.sin(dlat/2)**2 + math.cos(lat1) * math.cos(lat2) * math.sin(dlon/2)**2
    c = 2 * math.asin(math.sqrt(a))
    r = 6371 # Raio da terra em km
    return c * r

def is_within_delivery_radius(pizzeria_lat, pizzeria_lon, customer_lat, customer_lon, max_radius_km):
    distance = calculate_distance(pizzeria_lat, pizzeria_lon, customer_lat, customer_lon)
    return distance <= max_radius_km, distance
