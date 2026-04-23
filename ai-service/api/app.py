"""
Flask API for Disaster Risk Prediction
Endpoints:
- POST /api/predict - Get risk prediction
- GET /api/health - Health check
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Load the trained model
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, 'models', 'disaster_risk_model.pkl')
model = None

def load_model():
    """Load the pre-trained model"""
    global model
    if os.path.exists(MODEL_PATH):
        model = joblib.load(MODEL_PATH)
        print(f"Model loaded successfully from {MODEL_PATH}")
    else:
        print(f"WARNING: Model not found at {MODEL_PATH}")
        print("Please run train_model.py first!")

# Load model on startup
load_model()

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'service': 'AI Disaster Risk Prediction',
        'model_loaded': model is not None,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict disaster risk based on input parameters"""
    try:
        if model is None:
            return jsonify({
                'error': 'Model not loaded. Please train the model first.'
            }), 500
        
        # Get input data
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['rainfall', 'temperature', 'humidity', 'wind_speed', 'water_level']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Prepare features
        features = np.array([[
            float(data['rainfall']),
            float(data['temperature']),
            float(data['humidity']),
            float(data['wind_speed']),
            float(data['water_level'])
        ]])
        
        # Make prediction
        prediction = model.predict(features)[0]
        probabilities = model.predict_proba(features)[0]
        
        # Get risk classes
        risk_classes = model.classes_
        risk_probabilities = dict(zip(risk_classes, probabilities.tolist()))
        
        # Calculate overall risk percentage
        risk_map = {'LOW': 0.2, 'MEDIUM': 0.5, 'HIGH': 0.9}
        risk_percentage = risk_map.get(prediction, 0.5) * 100
        
        # Get confidence score
        confidence = max(probabilities) * 100
        
        # Determine disaster type based on features
        disaster_type = determine_disaster_type(data)
        
        # Prepare response
        response = {
            'prediction': prediction,
            'risk_percentage': round(risk_percentage, 2),
            'confidence_score': round(confidence, 2),
            'disaster_type': disaster_type,
            'probabilities': {k: round(v * 100, 2) for k, v in risk_probabilities.items()},
            'input_parameters': data,
            'timestamp': datetime.now().isoformat(),
            'model_version': '1.0'
        }
        
        return jsonify(response)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def determine_disaster_type(data):
    """Determine most likely disaster type based on parameters"""
    rainfall = data.get('rainfall', 0)
    wind_speed = data.get('wind_speed', 0)
    water_level = data.get('water_level', 0)
    temperature = data.get('temperature', 0)
    
    if rainfall > 100 or water_level > 5:
        return 'FLOOD'
    elif wind_speed > 70:
        return 'CYCLONE'
    elif temperature > 40:
        return 'FIRE'
    else:
        return 'GENERAL'

@app.route('/api/batch-predict', methods=['POST'])
def batch_predict():
    """Predict risk for multiple locations"""
    try:
        if model is None:
            return jsonify({'error': 'Model not loaded'}), 500
        
        data_list = request.get_json()
        
        if not isinstance(data_list, list):
            return jsonify({'error': 'Input must be a list'}), 400
        
        predictions = []
        
        for data in data_list:
            features = np.array([[
                float(data['rainfall']),
                float(data['temperature']),
                float(data['humidity']),
                float(data['wind_speed']),
                float(data['water_level'])
            ]])
            
            prediction = model.predict(features)[0]
            probabilities = model.predict_proba(features)[0]
            confidence = max(probabilities) * 100
            
            predictions.append({
                'location': data.get('location', 'Unknown'),
                'prediction': prediction,
                'confidence': round(confidence, 2),
                'disaster_type': determine_disaster_type(data)
            })
        
        return jsonify({
            'predictions': predictions,
            'total_count': len(predictions),
            'timestamp': datetime.now().isoformat()
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/model-info', methods=['GET'])
def model_info():
    """Get information about the model"""
    try:
        import json
        metadata_path = os.path.join(BASE_DIR, 'models', 'model_metadata.json')
        with open(metadata_path, 'r') as f:
            metadata = json.load(f)
        return jsonify(metadata)
    except:
        return jsonify({
            'model_version': '1.0',
            'status': 'Model metadata not found'
        })

if __name__ == '__main__':
    print("=" * 50)
    print("Starting AI Disaster Risk Prediction Service")
    print("Server running on: http://localhost:5000")
    print("=" * 50)
    app.run(host='0.0.0.0', port=5000, debug=True)
