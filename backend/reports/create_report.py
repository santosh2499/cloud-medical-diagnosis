from reportlab.pdfgen import canvas
import os
from datetime import datetime

def create_report(prediction, filename):
    os.makedirs("reports", exist_ok=True)

    report_path = os.path.join("reports", "medical_report.pdf")

    c = canvas.Canvas(report_path)

    c.setFont("Helvetica-Bold", 18)
    c.drawString(150, 800, "Medical Diagnosis Report")

    c.setFont("Helvetica", 12)
    c.drawString(50, 740, f"Image File: {filename}")
    c.drawString(50, 710, f"Prediction: {prediction}")

    c.drawString(50, 650, f"Generated At: {datetime.now()}")

    if prediction == "Pneumonia":
        c.drawString(50, 680, "Recommendation: Consult a doctor immediately.")
    else:
        c.drawString(50, 680, "Recommendation: No major issue detected.")

    c.save()

    return report_path