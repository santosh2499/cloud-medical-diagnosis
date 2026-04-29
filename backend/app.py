from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
import cv2
import numpy as np
from model.predict import predict_image
from reports.create_report import create_report
import sqlite3
from functools import wraps

# Create DB + table automatically
conn = sqlite3.connect("medical.db")
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    filename TEXT,
    prediction TEXT,
    confidence REAL,
    patient_id TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
""")

conn.commit()
conn.close()

app = Flask(__name__)
CORS(app)

# Authorization token for demo
DEMO_TOKEN = "demo-token"

# Authorization decorator
def require_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization")
        if token != DEMO_TOKEN:
            return jsonify({"error": "Unauthorized"}), 401
        return f(*args, **kwargs)
    return decorated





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
@require_auth
def upload():
    if 'file' not in request.files:
        return jsonify({"error": "No file received"}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400

    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)

    # Preprocess image
    processed_img = preprocess_image(filepath)

    # AI prediction
    result = predict_image(processed_img)

    # Extract prediction and confidence
    if isinstance(result, dict):
        prediction = result.get("prediction", "Unknown")
        confidence = result.get("confidence", 0)
    elif isinstance(result, tuple):
        prediction, confidence = result
    else:
        prediction = str(result)
        confidence = 95.4

    # Save to database
    conn = sqlite3.connect("medical.db")
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO reports (filename, prediction, confidence, patient_id) VALUES (?, ?, ?, ?)",
        (file.filename, prediction, confidence, "PAT-001")
    )
    conn.commit()
    conn.close()

    return jsonify({
        "message": "Processed successfully",
        "prediction": prediction,
        "confidence": confidence,
        "filename": file.filename,
        "report_url": "http://127.0.0.1:5000/download-report"
    })



@app.route('/download-report', methods=['GET'])
@require_auth
def download_report():
    return send_file("reports/medical_report.pdf", as_attachment=True)


@app.route('/generate_report', methods=['GET'])
@require_auth
def generate_report():
    try:
        # Get the latest prediction from database
        conn = sqlite3.connect("medical.db")
        cursor = conn.cursor()
        cursor.execute("SELECT prediction, filename FROM reports ORDER BY created_at DESC LIMIT 1")
        row = cursor.fetchone()
        conn.close()

        if not row:
            return jsonify({"error": "No predictions found"}), 404

        prediction, filename = row
        
        # Generate report
        report_path = create_report(prediction, filename)
        
        return jsonify({
            "message": "Report generated successfully",
            "report_path": report_path
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route('/history', methods=['GET'])
@require_auth
def history():
    try:
        conn = sqlite3.connect("medical.db")
        cursor = conn.cursor()

        cursor.execute("SELECT id, filename, prediction, confidence, patient_id, created_at FROM reports ORDER BY created_at DESC")
        rows = cursor.fetchall()

        conn.close()

        data = []
        for row in rows:
            data.append({
                "id": row[0],
                "filename": row[1],
                "prediction": row[2],
                "confidence": row[3],
                "patient_id": row[4],
                "date": row[5]
            })

        return jsonify({"history": data})
    except Exception as e:
        return jsonify({"error": str(e)}), 500



if __name__ == "__main__":
    app.run(debug=True)