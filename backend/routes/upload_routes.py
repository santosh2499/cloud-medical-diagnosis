"""
Upload Routes - Member B Task
Protected routes with token-based authorization
"""

from flask import request, jsonify
from functools import wraps

# Authorization token for demo
DEMO_TOKEN = "demo-token"

def require_auth(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization")
        if token != DEMO_TOKEN:
            return jsonify({"error": "Unauthorized"}), 401
        return f(*args, **kwargs)
    return decorated


# Example protected route
# @app.route('/upload', methods=['POST'])
# @require_auth
# def upload():
#     if 'file' not in request.files:
#         return jsonify({"error": "No file received"}), 400
#     
#     file = request.files['file']
#     # ... process file ...
#     return jsonify({"message": "Success"})


# Usage in frontend (axios):
# const res = await axios.post(
#   "http://127.0.0.1:5000/upload",
#   formData,
#   {
#     headers: {
#       Authorization: "demo-token"
#     }
#   }
# );
