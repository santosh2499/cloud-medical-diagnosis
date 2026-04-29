"""
Prediction Service - Member C Task
Prepare real model interface for future trained CNN model
"""

def load_model():
    """
    Load the trained CNN model
    Future: Replace with actual trained model loading
    Currently returns None as placeholder
    """
    # TODO: Load trained model here
    # from tensorflow import keras
    # model = keras.models.load_model('models/trained_model.h5')
    # return model
    return None


model = load_model()


def predict_image(image):
    """
    Make prediction on medical image
    
    Args:
        image: Preprocessed image array
        
    Returns:
        tuple: (prediction_label, confidence_score)
    """
    # Placeholder implementation
    # Future: Use model.predict(image) for real predictions
    
    prediction = "Normal"  # or "Pneumonia", "TB", etc.
    confidence = 95.4      # Confidence percentage
    
    return prediction, confidence


def get_prediction_details(image):
    """
    Get detailed prediction with multiple outputs
    
    Args:
        image: Preprocessed image array
        
    Returns:
        dict: Detailed prediction results
    """
    prediction, confidence = predict_image(image)
    
    return {
        "prediction": prediction,
        "confidence": confidence,
        "model_version": "1.0-placeholder",
        "processing_time_ms": 45.2
    }
