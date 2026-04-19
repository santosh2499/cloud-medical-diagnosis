from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
import cv2
import numpy as np
from model.predict import predict_image
from reports.create_report import create_report
import sqlite3

# Create DB + table automatically
conn = sqlite3.connect("medical.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT,
    prediction TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
""")



app = Flask(__name__)
CORS(app)





UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)




def preprocess_image(image_path):
    # Read image
    img = cv2.imread(image_path)

    # Resize (important for ML model)
    img = cv2.resize(img, (224, 224))

    # Convert to grayscale
    img = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # Normalize (0 to 1)
    img = img / 255.0

    return img





@app.route('/upload', methods=['POST'])
def upload():
    if 'image' not in request.files:
        return jsonify({"message": "No file received"}), 400

    file = request.files['image']
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    # 🔥 NEW: preprocess image
    processed_img = preprocess_image(filepath)

    # 🔥 AI prediction
    result = predict_image(processed_img)

    # Normalize model output for storage/reporting.
    if isinstance(result, dict):
        prediction_value = result.get("prediction", "Unknown")
    else:
        prediction_value = str(result)

    # save to database
    conn = sqlite3.connect("medical.db")
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO reports (filename, prediction) VALUES (?, ?)",
        (file.filename, prediction_value)
    )
    conn.commit()
    conn.close()

    
    report_path = create_report(prediction_value, file.filename)


    return jsonify({
    "message": "Processed successfully",
    "prediction": result,
    "report_url": "http://127.0.0.1:5000/download-report"
})



@app.route('/download-report', methods=['GET'])
def download_report():
    return send_file("reports/medical_report.pdf", as_attachment=True)



@app.route('/history', methods=['GET'])
def history():
    conn = sqlite3.connect("medical.db")
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM reports")
    rows = cursor.fetchall()

    conn.close()

    data = []
    for row in rows:
        data.append({
            "id": row[0],
            "filename": row[1],
            "prediction": row[2]
        })

    return jsonify(data)



if __name__ == "__main__":
    app.run(debug=True)