from flask import Flask, jsonify
from flask_cors import CORS
from utils.db import supabase
from routes.catalog import catalog_bp
from routes.orders import orders_bp
from routes.engagement import engagement_bp

app = Flask(__name__)
CORS(app) # Enable CORS for frontend integration

# Register Blueprints
app.register_blueprint(catalog_bp, url_prefix='/api/catalog')
app.register_blueprint(orders_bp, url_prefix='/api/orders')
app.register_blueprint(engagement_bp, url_prefix='/api/engagement')

@app.route('/api/health')
def health_check():
    return jsonify({
        "status": "success",
        "message": "MonteAqui API is running!",
        "database_connected": supabase is not None
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
