import random

def predict_image(image):
    classes = ["Normal", "Pneumonia"]
    return {
        "prediction": random.choice(classes),
        "confidence": round(random.uniform(80, 99), 2)
    }