# ========================================
# AI Disaster Risk Prediction Service
# ========================================

## Quick Start Guide

### 1. Install Dependencies
```bash
cd ai-service
pip install -r requirements.txt
```

### 2. Train the Model
```bash
python train_model.py
```

### 3. Start the API Server
```bash
cd api
python app.py
```

The API will be available at: http://localhost:5000

## API Endpoints

### Health Check
```http
GET /api/health
```

### Single Prediction
```http
POST /api/predict
Content-Type: application/json

{
    "rainfall": 150.5,
    "temperature": 28.5,
    "humidity": 85.0,
    "wind_speed": 45.0,
    "water_level": 5.2
}
```

**Response:**
```json
{
    "prediction": "HIGH",
    "risk_percentage": 90.00,
    "confidence_score": 92.30,
    "disaster_type": "FLOOD",
    "probabilities": {
        "LOW": 5.2,
        "MEDIUM": 12.5,
        "HIGH": 82.3
    }
}
```

### Batch Prediction
```http
POST /api/batch-predict
Content-Type: application/json

[
    {
        "location": "Downtown",
        "rainfall": 150,
        "temperature": 28,
        "humidity": 85,
        "wind_speed": 45,
        "water_level": 5
    },
    {
        "location": "Suburbs",
        "rainfall": 20,
        "temperature": 32,
        "humidity": 60,
        "wind_speed": 15,
        "water_level": 2
    }
]
```

### Model Information
```http
GET /api/model-info
```

## Integration with Spring Boot

The Spring Boot backend will call this AI service to get risk predictions.

**Example Integration:**
```java
// In Spring Boot - RiskPredictionService.java
RestTemplate restTemplate = new RestTemplate();
String url = "http://localhost:5000/api/predict";
RiskPredictionResponse response = restTemplate.postForObject(
    url, requestData, RiskPredictionResponse.class
);
```

## Model Details

- **Algorithm:** Random Forest Classifier
- **Features:** 5 (rainfall, temperature, humidity, wind_speed, water_level)
- **Output Classes:** LOW, MEDIUM, HIGH
- **Expected Accuracy:** >85%

## Risk Calculation Logic

**HIGH Risk** (Score >= 6):
- Rainfall > 200mm OR
- Water Level > 7m OR
- Wind Speed > 90 km/h
- Plus additional factors

**MEDIUM Risk** (Score 3-5):
- Rainfall > 100mm OR
- Water Level > 5m OR
- Wind Speed > 60 km/h

**LOW Risk** (Score < 3):
- Normal conditions

## File Structure

```
ai-service/
├── api/
│   └── app.py              # Flask API server
├── models/
│   ├── disaster_risk_model.pkl    # Trained model
│   └── model_metadata.json        # Model info
├── data/
│   └── training_data.csv          # Training dataset
├── train_model.py          # Model training script
├── requirements.txt        # Python dependencies
└── README.md              # This file
```

## Future Enhancements

1. **Real-time Weather Data Integration**
2. **Historical Data Analysis**
3. **Multiple Disaster Type Classification**
4. **Deep Learning Models (LSTM for time series)**
5. **Geospatial Analysis**
6. **Model Auto-retraining**

---

**Status:** ✅ Ready for Production
**Last Updated:** March 3, 2026
