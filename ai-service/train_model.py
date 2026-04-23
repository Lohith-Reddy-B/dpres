"""
AI Disaster Risk Prediction Service
Training Script for Random Forest Model
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix
import joblib
import json
from datetime import datetime

# Create sample training data
def generate_training_data(num_samples=1000):
    """Generate synthetic disaster risk training data"""
    np.random.seed(42)
    
    data = []
    for _ in range(num_samples):
        # Generate features
        rainfall = np.random.uniform(0, 300)  # mm
        temperature = np.random.uniform(15, 45)  # Celsius
        humidity = np.random.uniform(30, 100)  # %
        wind_speed = np.random.uniform(0, 120)  # km/h
        water_level = np.random.uniform(0, 10)  # meters
        
        # Determine risk level based on conditions
        risk_score = 0
        
        # Rainfall contribution
        if rainfall > 200:
            risk_score += 3
        elif rainfall > 100:
            risk_score += 2
        elif rainfall > 50:
            risk_score += 1
            
        # Water level contribution
        if water_level > 7:
            risk_score += 3
        elif water_level > 5:
            risk_score += 2
        elif water_level > 3:
            risk_score += 1
            
        # Wind speed contribution
        if wind_speed > 90:
            risk_score += 3
        elif wind_speed > 60:
            risk_score += 2
        elif wind_speed > 40:
            risk_score += 1
            
        # Humidity contribution
        if humidity > 85:
            risk_score += 1
            
        # Temperature extremes
        if temperature > 40 or temperature < 18:
            risk_score += 1
        
        # Map score to risk level
        if risk_score >= 6:
            risk = 'HIGH'
        elif risk_score >= 3:
            risk = 'MEDIUM'
        else:
            risk = 'LOW'
        
        data.append({
            'rainfall': rainfall,
            'temperature': temperature,
            'humidity': humidity,
            'wind_speed': wind_speed,
            'water_level': water_level,
            'risk_level': risk
        })
    
    return pd.DataFrame(data)

def train_model():
    """Train Random Forest model for disaster risk prediction"""
    print("=" * 50)
    print("AI Disaster Risk Prediction - Model Training")
    print("=" * 50)
    
    # Generate training data
    print("\n1. Generating training data...")
    df = generate_training_data(1000)
    
    # Save sample data
    df.to_csv('data/training_data.csv', index=False)
    print(f"   Saved {len(df)} samples to data/training_data.csv")
    
    # Prepare features and labels
    print("\n2. Preparing features and labels...")
    X = df[['rainfall', 'temperature', 'humidity', 'wind_speed', 'water_level']]
    y = df['risk_level']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print(f"   Training samples: {len(X_train)}")
    print(f"   Testing samples: {len(X_test)}")
    
    # Train Random Forest model
    print("\n3. Training Random Forest model...")
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42,
        n_jobs=-1
    )
    
    model.fit(X_train, y_train)
    print("   Model training completed!")
    
    # Evaluate model
    print("\n4. Evaluating model...")
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"   Accuracy: {accuracy * 100:.2f}%")
    print("\n   Classification Report:")
    print(classification_report(y_test, y_pred))
    
    # Feature importance
    print("\n5. Feature Importance:")
    feature_names = X.columns
    importances = model.feature_importances_
    for name, importance in zip(feature_names, importances):
        print(f"   {name}: {importance:.4f}")
    
    # Save model
    print("\n6. Saving model...")
    model_filename = 'models/disaster_risk_model.pkl'
    joblib.dump(model, model_filename)
    print(f"   Model saved to {model_filename}")
    
    # Save metadata
    metadata = {
        'model_version': '1.0',
        'trained_date': datetime.now().isoformat(),
        'accuracy': float(accuracy),
        'features': list(feature_names),
        'risk_levels': ['LOW', 'MEDIUM', 'HIGH'],
        'num_samples': len(df)
    }
    
    with open('models/model_metadata.json', 'w') as f:
        json.dump(metadata, f, indent=4)
    print("   Metadata saved to models/model_metadata.json")
    
    print("\n" + "=" * 50)
    print("Training completed successfully!")
    print("=" * 50)
    
    return model, accuracy

if __name__ == "__main__":
    model, accuracy = train_model()
